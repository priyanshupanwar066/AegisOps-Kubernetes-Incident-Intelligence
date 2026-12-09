
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import axios from "axios";

import { detectIncidents } from "./services/incidentDetection";
import { analyzeRootCause } from "./services/rootCauseAnalysis";
import { evaluateRemediation } from "./services/remediationPolicy";
import { executeScaling } from "./services/kubernetesRemediation";
import { validateRecovery } from "./services/recoveryValidation";

import {
  saveRemediationRequest,
  getAllRemediationRequests,
  getRemediationRequest,
  updateRemediationRequest,
  addAuditEvent,
  getAuditEvents,
} from "./services/remediationStore";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const PROMETHEUS_URL =
  process.env.PROMETHEUS_URL || "http://localhost:9090";

const LOKI_URL =
  process.env.LOKI_URL || "http://localhost:3100";

// Prevent simultaneous execution of the same request
const executingRequests = new Set<string>();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Shared evidence collection
async function fetchEvidence() {
  const end = Math.floor(Date.now() / 1000);
  const start = end - 15 * 60;

  const [metricsResult, logsResult] = await Promise.allSettled([
    axios.get(`${PROMETHEUS_URL}/api/v1/query`, {
      params: {
        query: 'probe_success{instance=~".*cartix.*"}',
      },
      timeout: 10000,
    }),

    axios.get(`${LOKI_URL}/loki/api/v1/query_range`, {
      params: {
        query: '{namespace="cartix"}',
        start: String(start * 1_000_000_000),
        end: String(end * 1_000_000_000),
        limit: 50,
        direction: "BACKWARD",
      },
      timeout: 10000,
    }),
  ]);

  const metricsAvailable = metricsResult.status === "fulfilled";
  const logsAvailable = logsResult.status === "fulfilled";

  const metrics = metricsAvailable
    ? metricsResult.value.data?.data?.result ?? []
    : [];

  const logStreams = logsAvailable
    ? logsResult.value.data?.data?.result ?? []
    : [];

  const logs = logStreams.flatMap((stream: any) =>
    (stream.values ?? []).map((entry: any) => ({
      timestamp: entry[0],
      message: entry[1],
      labels: stream.stream,
    }))
  );

  return {
    status: metricsAvailable && logsAvailable ? "success" : "partial",
    generatedAt: new Date().toISOString(),
    sources: {
      prometheus: {
        available: metricsAvailable,
        error: metricsAvailable ? null : String(metricsResult.reason),
      },
      loki: {
        available: logsAvailable,
        error: logsAvailable ? null : String(logsResult.reason),
      },
    },
    evidence: {
      metrics,
      logs,
    },
    summary: {
      metricCount: metrics.length,
      logCount: logs.length,
    },
  };
}

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "AegisOps Incident Intelligence",
    timestamp: new Date().toISOString(),
  });
});

// Evidence API
app.get("/api/incidents/evidence", async (_req, res) => {
  try {
    const result = await fetchEvidence();

    res.status(200).json({
      service: "AegisOps Incident Intelligence",
      timeWindow: "Last 15 minutes",
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to collect incident evidence.",
    });
  }
});

// Incident detection API
app.get("/api/incidents/detect", async (_req, res) => {
  try {
    const result = await fetchEvidence();
    const incidents = detectIncidents(result.evidence);

    res.status(200).json({
      service: "AegisOps Incident Intelligence",
      status: result.status,
      generatedAt: result.generatedAt,
      sources: result.sources,
      incidents,
      summary: {
        totalIncidents: incidents.length,
        critical: incidents.filter((i) => i.severity === "CRITICAL").length,
        high: incidents.filter((i) => i.severity === "HIGH").length,
        medium: incidents.filter((i) => i.severity === "MEDIUM").length,
        low: incidents.filter((i) => i.severity === "LOW").length,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Incident detection failed.",
    });
  }
});

// Root Cause Analysis API
app.get("/api/incidents/rca", async (_req, res) => {
  try {
    const result = await fetchEvidence();
    const incidents = detectIncidents(result.evidence);
    const analysis = analyzeRootCause(incidents);

    res.status(200).json({
      service: "AegisOps Incident Intelligence",
      status: result.status,
      generatedAt: result.generatedAt,
      analysis,
      summary: {
        totalAnalyzed: analysis.length,
        highConfidence: analysis.filter((i) => i.confidence === "HIGH").length,
        mediumConfidence: analysis.filter((i) => i.confidence === "MEDIUM").length,
        lowConfidence: analysis.filter((i) => i.confidence === "LOW").length,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Root cause analysis failed.",
    });
  }
});

// Remediation Policy Evaluation API
app.post("/api/remediation/evaluate", (req, res) => {
  try {
    const { incidentType, affectedService, action } = req.body;

    if (!incidentType || !affectedService || !action) {
      return res.status(400).json({
        status: "error",
        message:
          "incidentType, affectedService and action are required.",
      });
    }

    const remediation = evaluateRemediation(
      incidentType,
      affectedService,
      action
    );

    const savedRequest = saveRemediationRequest(remediation);

    return res.status(200).json({
      service: "AegisOps Remediation Policy Engine",
      status: "evaluated",
      remediation: savedRequest,
      execution: "NOT_EXECUTED",
    });
  } catch (error) {
    return res.status(403).json({
      status: "rejected",
      message:
        error instanceof Error
          ? error.message
          : "Remediation policy evaluation failed.",
      execution: "NOT_EXECUTED",
    });
  }
});

// List all remediation requests
app.get("/api/remediation/requests", (_req, res) => {
  const requests = getAllRemediationRequests();

  res.status(200).json({
    service: "AegisOps Remediation Workflow",
    requests,
    total: requests.length,
  });
});

// Approve a remediation request
app.post("/api/remediation/:id/approve", (req, res) => {
  const { id } = req.params;
  const { approvedBy, reason } = req.body;

  if (!approvedBy || !reason) {
    return res.status(400).json({
      status: "error",
      message: "approvedBy and reason are required.",
    });
  }

  const request = getRemediationRequest(id);

  if (!request) {
    return res.status(404).json({
      status: "error",
      message: "Remediation request not found.",
    });
  }

  if (request.status !== "PENDING_APPROVAL") {
    return res.status(409).json({
      status: "error",
      message: `Cannot approve request with status ${request.status}.`,
    });
  }

  const updated = updateRemediationRequest(id, {
    status: "APPROVED",
    decidedAt: new Date().toISOString(),
    decidedBy: String(approvedBy),
    decisionReason: String(reason),
  });

  addAuditEvent(
    id,
    "APPROVED",
    String(approvedBy),
    String(reason)
  );

  return res.status(200).json({
    status: "approved",
    remediation: updated,
    execution: "NOT_EXECUTED",
  });
});

// Reject a remediation request
app.post("/api/remediation/:id/reject", (req, res) => {
  const { id } = req.params;
  const { rejectedBy, reason } = req.body;

  if (!rejectedBy || !reason) {
    return res.status(400).json({
      status: "error",
      message: "rejectedBy and reason are required.",
    });
  }

  const request = getRemediationRequest(id);

  if (!request) {
    return res.status(404).json({
      status: "error",
      message: "Remediation request not found.",
    });
  }

  if (request.status !== "PENDING_APPROVAL") {
    return res.status(409).json({
      status: "error",
      message: `Cannot reject request with status ${request.status}.`,
    });
  }

  const updated = updateRemediationRequest(id, {
    status: "REJECTED",
    decidedAt: new Date().toISOString(),
    decidedBy: String(rejectedBy),
    decisionReason: String(reason),
  });

  addAuditEvent(
    id,
    "REJECTED",
    String(rejectedBy),
    String(reason)
  );

  return res.status(200).json({
    status: "rejected",
    remediation: updated,
    execution: "NOT_EXECUTED",
  });
});

// Execute an approved remediation request
app.post("/api/remediation/:id/execute", async (req, res) => {
  const { id } = req.params;
  const { replicas, executedBy } = req.body;

  const request = getRemediationRequest(id);

  if (!request) {
    return res.status(404).json({
      status: "error",
      message: "Remediation request not found.",
    });
  }

  if (request.status !== "APPROVED") {
    return res.status(409).json({
      status: "error",
      message: "Only approved remediation requests can be executed.",
      currentStatus: request.status,
      execution: "NOT_EXECUTED",
    });
  }

  if (executingRequests.has(id)) {
    return res.status(409).json({
      status: "error",
      message: "This remediation request is already executing.",
    });
  }

  if (request.action !== "SCALE_DEPLOYMENT") {
    return res.status(400).json({
      status: "error",
      message: "Only SCALE_DEPLOYMENT is supported by the current executor.",
      execution: "NOT_EXECUTED",
    });
  }

  if (
    !Number.isInteger(replicas) ||
    replicas < 1 ||
    replicas > 3
  ) {
    return res.status(400).json({
      status: "error",
      message: "replicas must be an integer between 1 and 3.",
      execution: "NOT_EXECUTED",
    });
  }

  if (
    request.affectedService !== "cartix-backend" &&
    request.affectedService !== "cartix-frontend"
  ) {
    return res.status(403).json({
      status: "error",
      message: "Target deployment is not allowed.",
      execution: "NOT_EXECUTED",
    });
  }

  executingRequests.add(id);

  try {
    // Step 1: Execute the approved Kubernetes scaling action.
    const output = await executeScaling(
      request.affectedService,
      replicas
    );

    const executedAt = new Date().toISOString();

    // Step 2: Validate deployment readiness and application health.
    let recovery;

    try {
      recovery = await validateRecovery(
        request.affectedService,
        replicas
      );
    } catch (error) {
      recovery = {
        status: "NOT_RECOVERED" as const,
        validatedAt: new Date().toISOString(),
        deployment: request.affectedService,
        expectedReplicas: replicas,
        checks: [
          {
            name: "Recovery Validation",
            status: "FAILED" as const,
            details:
              error instanceof Error
                ? error.message
                : "Unexpected recovery validation error.",
          },
        ],
      };
    }

    // Step 3: Save execution and recovery results separately.
    const updated = updateRemediationRequest(id, {
      status: "EXECUTED",
      executedAt,
      executionResult: output || "Scaling command completed.",
      recoveryStatus: recovery.status,
      recoveryValidatedAt: recovery.validatedAt,
      recoveryChecks: recovery.checks,
    });

    addAuditEvent(
      id,
      "EXECUTED",
      String(executedBy || "AegisOps Executor"),
      `Deployment scaled to ${replicas} replicas. ${output}`
    );

    addAuditEvent(
      id,
      recovery.status === "RECOVERED"
        ? "RECOVERY_VALIDATED"
        : "RECOVERY_FAILED",
      "AegisOps Recovery Validator",
      `Recovery status: ${recovery.status}. ${JSON.stringify(recovery.checks)}`
    );

    return res.status(200).json({
      service: "AegisOps Kubernetes Remediation",
      status: "executed",
      remediation: updated,
      execution: "SUCCESS",
      output,
      recovery,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Kubernetes remediation execution failed.";

    updateRemediationRequest(id, {
      status: "FAILED",
      executedAt: new Date().toISOString(),
      executionResult: message,
    });

    addAuditEvent(
      id,
      "FAILED",
      String(executedBy || "AegisOps Executor"),
      message
    );

    return res.status(500).json({
      service: "AegisOps Kubernetes Remediation",
      status: "failed",
      message,
      execution: "FAILED",
    });
  } finally {
    executingRequests.delete(id);
  }
});

// Remediation audit log
app.get("/api/remediation/audit", (req, res) => {
  const remediationId =
    typeof req.query.remediationId === "string"
      ? req.query.remediationId
      : undefined;

  res.status(200).json({
    service: "AegisOps Remediation Audit",
    events: getAuditEvents(remediationId),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`AegisOps API running on port ${PORT}`);
});
