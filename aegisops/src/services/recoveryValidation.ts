import axios from "axios";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const ALLOWED_DEPLOYMENTS = [
  "cartix-backend",
  "cartix-frontend",
];

export interface RecoveryCheck {
  name: string;
  status: "PASSED" | "FAILED";
  details: string;
}

export interface RecoveryValidationResult {
  status: "RECOVERED" | "NOT_RECOVERED";
  validatedAt: string;
  deployment: string;
  expectedReplicas: number;
  checks: RecoveryCheck[];
}

const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function validateRecovery(
  deploymentName: string,
  expectedReplicas: number
): Promise<RecoveryValidationResult> {
  if (!ALLOWED_DEPLOYMENTS.includes(deploymentName)) {
    throw new Error("Recovery validation target is not allowed.");
  }

  if (
    !Number.isInteger(expectedReplicas) ||
    expectedReplicas < 1 ||
    expectedReplicas > 3
  ) {
    throw new Error("Expected replicas must be between 1 and 3.");
  }

  const checks: RecoveryCheck[] = [];

  // Wait up to 30 seconds for the Deployment to become ready.
  let deploymentReady = false;
  let deploymentDetails = "Deployment readiness was not confirmed.";

  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      const { stdout } = await execFileAsync(
        "kubectl",
        [
          "get",
          "deployment",
          deploymentName,
          "--namespace=cartix",
          "-o",
          "json",
        ],
        { timeout: 10000 }
      );

      const deployment = JSON.parse(stdout);
      const desired = deployment.spec?.replicas ?? 0;
      const ready = deployment.status?.readyReplicas ?? 0;
      const available = deployment.status?.availableReplicas ?? 0;
      const updated = deployment.status?.updatedReplicas ?? 0;
      const observedGeneration =
        deployment.status?.observedGeneration ?? 0;
      const generation = deployment.metadata?.generation ?? 0;

      deploymentReady =
        desired === expectedReplicas &&
        ready >= expectedReplicas &&
        available >= expectedReplicas &&
        updated >= expectedReplicas &&
        observedGeneration >= generation;

      deploymentDetails =
        `Desired: ${desired}, Ready: ${ready}, Available: ${available}, ` +
        `Updated: ${updated}, Expected: ${expectedReplicas}.`;

      if (deploymentReady) {
        break;
      }
    } catch (error) {
      deploymentDetails =
        error instanceof Error
          ? error.message
          : "Could not read Kubernetes Deployment status.";
    }

    if (attempt < 10) {
      await sleep(3000);
    }
  }

  checks.push({
    name: "Kubernetes Deployment Readiness",
    status: deploymentReady ? "PASSED" : "FAILED",
    details: deploymentDetails,
  });

  // Check the actual application health endpoint.
  const healthUrl =
    deploymentName === "cartix-backend"
      ? "http://cartix-backend.cartix.svc.cluster.local:5000/api/health"
      : "http://cartix-frontend.cartix.svc.cluster.local/";

  let applicationHealthy = false;
  let healthDetails = "Application health check failed.";

  try {
    const response = await axios.get(healthUrl, {
      timeout: 5000,
      validateStatus: () => true,
    });

    applicationHealthy =
      response.status === 200 &&
      (
        deploymentName !== "cartix-backend" ||
        response.data?.status === "ok"
      );

    healthDetails =
      `HTTP ${response.status}; ` +
      `Response: ${JSON.stringify(response.data).slice(0, 300)}`;
  } catch (error) {
    healthDetails =
      error instanceof Error
        ? error.message
        : "Application health endpoint could not be reached.";
  }

  checks.push({
    name: "Application Health Endpoint",
    status: applicationHealthy ? "PASSED" : "FAILED",
    details: healthDetails,
  });

  const recovered = checks.every(
    (check) => check.status === "PASSED"
  );

  return {
    status: recovered ? "RECOVERED" : "NOT_RECOVERED",
    validatedAt: new Date().toISOString(),
    deployment: deploymentName,
    expectedReplicas,
    checks,
  };
}
