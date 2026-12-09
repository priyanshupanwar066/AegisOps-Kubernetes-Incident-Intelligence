export type RemediationAction =
  | "RESTART_POD"
  | "SCALE_DEPLOYMENT"
  | "ROLLBACK_DEPLOYMENT";

export type RemediationRisk =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type RemediationStatus =
  | "PENDING_APPROVAL"
  | "AUTO_APPROVED"
  | "APPROVED"
  | "REJECTED"
  | "EXECUTED"
  | "FAILED";

export type RecoveryStatus =
  | "RECOVERED"
  | "NOT_RECOVERED";

export interface RecoveryCheck {
  name: string;
  status: "PASSED" | "FAILED";
  details: string;
}

export interface RemediationRequest {
  id: string;
  incidentType: string;
  affectedService: string;
  action: RemediationAction;
  risk: RemediationRisk;
  requiresApproval: boolean;
  status: RemediationStatus;
  reason: string;
  createdAt: string;

  decidedAt?: string;
  decidedBy?: string;
  decisionReason?: string;

  executedAt?: string;
  executionResult?: string;

  recoveryStatus?: RecoveryStatus;
  recoveryValidatedAt?: string;
  recoveryChecks?: RecoveryCheck[];
}

export type RemediationAuditEventType =
  | "REQUESTED"
  | "AUTO_APPROVED"
  | "APPROVED"
  | "REJECTED"
  | "EXECUTED"
  | "FAILED"
  | "RECOVERY_VALIDATED"
  | "RECOVERY_FAILED";

export interface RemediationAuditEvent {
  id: string;
  remediationId: string;
  eventType: RemediationAuditEventType;
  timestamp: string;
  actor: string;
  details: string;
}
