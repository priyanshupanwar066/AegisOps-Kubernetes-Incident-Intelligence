
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const ALLOWED_DEPLOYMENTS = [
  "cartix-backend",
  "cartix-frontend",
];

export async function executeScaling(
  deploymentName: string,
  replicas: number
): Promise<string> {
  if (!ALLOWED_DEPLOYMENTS.includes(deploymentName)) {
    throw new Error("Deployment is not allowed.");
  }

  if (
    !Number.isInteger(replicas) ||
    replicas < 1 ||
    replicas > 3
  ) {
    throw new Error("Replicas must be between 1 and 3.");
  }

  const args = [
    "scale",
    `deployment/${deploymentName}`,
    `--replicas=${replicas}`,
    "--namespace=cartix",
  ];

  const { stdout } = await execFileAsync("kubectl", args, {
    timeout: 15000,
  });

  return stdout.trim();
}
