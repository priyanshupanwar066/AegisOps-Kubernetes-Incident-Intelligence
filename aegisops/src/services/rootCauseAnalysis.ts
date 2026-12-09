import type { DetectedIncident } from "../types/incident";

export interface RCAResult {
  incidentType: string;
  affectedService: string;
  probableRootCause: string;
  supportingEvidence: string[];
  impact: string;
  recommendedAction: string;
  confidence: "LOW" | "MEDIUM" | "HIGH";
}

export function analyzeRootCause(
  incidents: DetectedIncident[]
): RCAResult[] {
  return incidents.map((incident) => {
    if (incident.incidentType === "FILE_DESCRIPTOR_EXHAUSTION") {
      return {
        incidentType: incident.incidentType,
        affectedService: incident.affectedService,
        probableRootCause:
          "The application or its runtime may be exhausting available file descriptors or failing to create filesystem watchers.",
        supportingEvidence: [
          `Loki detected ${incident.occurrenceCount} matching 'too many open files' log entries.`,
          `Affected workload: ${incident.affectedService}.`,
        ],
        impact:
          "File access, filesystem watching, or application operations may become unreliable.",
        recommendedAction:
          "Inspect process file descriptor usage, container limits, and filesystem watcher configuration before considering a restart.",
        confidence: "MEDIUM",
      };
    }

    if (incident.incidentType === "APPLICATION_UNAVAILABLE") {
      return {
        incidentType: incident.incidentType,
        affectedService: incident.affectedService,
        probableRootCause:
          "The application health endpoint is failing. The underlying cause is not yet established.",
        supportingEvidence: [
          "Prometheus reported a failed application health probe.",
        ],
        impact:
          "Users may be unable to access the affected application service.",
        recommendedAction:
          "Inspect application logs, pod events, readiness status, and service connectivity.",
        confidence: "HIGH",
      };
    }

    if (
      incident.incidentType === "CONTAINER_CRASH" ||
      incident.incidentType === "CONTAINER_BACKOFF"
    ) {
      return {
        incidentType: incident.incidentType,
        affectedService: incident.affectedService,
        probableRootCause:
          "The container is failing to start or repeatedly restarting. The underlying failure requires log and event investigation.",
        supportingEvidence: [
          incident.description,
          `Matching log occurrences: ${incident.occurrenceCount}.`,
        ],
        impact:
          "The affected workload may experience interrupted service availability.",
        recommendedAction:
          "Inspect previous container logs, pod events, deployment configuration, and resource limits.",
        confidence: "MEDIUM",
      };
    }

    return {
      incidentType: incident.incidentType,
      affectedService: incident.affectedService,
      probableRootCause:
        "The incident has been detected, but no specific root-cause rule is available yet.",
      supportingEvidence: [incident.description],
      impact: "Impact requires further investigation.",
      recommendedAction:
        "Collect additional Kubernetes events, application logs, and metrics.",
      confidence: "LOW",
    };
  });
}
