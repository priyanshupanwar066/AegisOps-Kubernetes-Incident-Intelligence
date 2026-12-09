
import { randomUUID } from "crypto";

import type {
  RemediationRequest,
  RemediationAuditEvent,
  RemediationAuditEventType,
} from "../types/remediation";

const remediationRequests = new Map<string, RemediationRequest>();

const auditEvents: RemediationAuditEvent[] = [];

export function saveRemediationRequest(
  request: RemediationRequest
): RemediationRequest {
  remediationRequests.set(request.id, request);

  addAuditEvent(
    request.id,
    request.status === "AUTO_APPROVED"
      ? "AUTO_APPROVED"
      : "REQUESTED",
    "AegisOps Policy Engine",
    request.reason
  );

  return request;
}

export function getRemediationRequest(
  id: string
): RemediationRequest | undefined {
  return remediationRequests.get(id);
}

export function getAllRemediationRequests(): RemediationRequest[] {
  return Array.from(remediationRequests.values());
}

export function updateRemediationRequest(
  id: string,
  updates: Partial<RemediationRequest>
): RemediationRequest | undefined {
  const existing = remediationRequests.get(id);

  if (!existing) {
    return undefined;
  }

  const updated = {
    ...existing,
    ...updates,
    id: existing.id,
  };

  remediationRequests.set(id, updated);

  return updated;
}

export function addAuditEvent(
  remediationId: string,
  eventType: RemediationAuditEventType,
  actor: string,
  details: string
): RemediationAuditEvent {
  const event: RemediationAuditEvent = {
    id: randomUUID(),
    remediationId,
    eventType,
    timestamp: new Date().toISOString(),
    actor,
    details,
  };

  auditEvents.push(event);

  return event;
}

export function getAuditEvents(
  remediationId?: string
): RemediationAuditEvent[] {
  if (!remediationId) {
    return [...auditEvents];
  }

  return auditEvents.filter(
    (event) => event.remediationId === remediationId
  );
}
