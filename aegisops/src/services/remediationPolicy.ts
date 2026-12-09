
import { randomUUID } from "crypto";

import type {
  RemediationAction,
  RemediationRequest,
  RemediationRisk,
} from "../types/remediation";

const remediationRules: Record<
  string,
  {
    allowedActions: RemediationAction[];
    risk: RemediationRisk;
  }
> = {
  CONTAINER_CRASH: {
    allowedActions: ["RESTART_POD"],
    risk: "LOW",
  },

  CONTAINER_BACKOFF: {
    allowedActions: ["RESTART_POD"],
    risk: "MEDIUM",
  },

  APPLICATION_UNAVAILABLE: {
    allowedActions: ["RESTART_POD", "SCALE_DEPLOYMENT"],
    risk: "MEDIUM",
  },

  FILE_DESCRIPTOR_EXHAUSTION: {
    allowedActions: [],
    risk: "HIGH",
  },
};

export function evaluateRemediation(
  incidentType: string,
  affectedService: string,
  action: RemediationAction
): RemediationRequest {
  const rule = remediationRules[incidentType];

  if (!rule) {
    throw new Error(
      "Unknown incident type. Remediation is not allowed."
    );
  }

  if (!rule.allowedActions.includes(action)) {
    throw new Error(
      `Action ${action} is not permitted for ${incidentType}.`
    );
  }

  const requiresApproval = rule.risk !== "LOW";

  return {
    id: randomUUID(),
    incidentType,
    affectedService,
    action,
    risk: rule.risk,
    requiresApproval,
    status: requiresApproval
      ? "PENDING_APPROVAL"
      : "AUTO_APPROVED",
    reason: requiresApproval
      ? "Human approval is required before execution."
      : "Action is permitted by the current low-risk policy.",
    createdAt: new Date().toISOString(),
  };
}
