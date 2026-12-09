import type { DetectedIncident } from "../types/incident";

interface Evidence {
  metrics: any[];
  logs: any[];
}

export function detectIncidents(evidence: Evidence): DetectedIncident[] {
  const incidentMap = new Map<string, DetectedIncident>();

  function addIncident(
    incidentType: string,
    severity: DetectedIncident["severity"],
    affectedService: string,
    description: string,
    evidenceSource: string
  ) {
    const key = `${incidentType}:${affectedService}`;
    const existing = incidentMap.get(key);

    if (existing) {
      existing.occurrenceCount += 1;
      return;
    }

    incidentMap.set(key, {
      incidentType,
      severity,
      affectedService,
      description,
      evidenceSource: [evidenceSource],
      status: "OPEN",
      detectedAt: new Date().toISOString(),
      occurrenceCount: 1,
    });
  }

  // Rule 1: Application health probe failure
  for (const metric of evidence.metrics ?? []) {
    const value = metric.value?.[1];
    const instance = metric.metric?.instance ?? "";

    if (value === "0") {
      addIncident(
        "APPLICATION_UNAVAILABLE",
        "CRITICAL",
        instance.includes("backend") ? "cartix-backend" : "cartix-frontend",
        "Application health probe is failing.",
        "Prometheus"
      );
    }
  }

  // Rule 2: Container crash and resource warnings
  for (const log of evidence.logs ?? []) {
    const message = String(log.message ?? "").toLowerCase();
    const pod = log.labels?.pod ?? "unknown";

    if (
      message.includes("crashloopbackoff") ||
      message.includes("back-off restarting failed container")
    ) {
      addIncident(
        "CONTAINER_CRASH",
        "CRITICAL",
        pod,
        "Container crash or restart failure detected in logs.",
        "Loki"
      );
    } else if (message.includes("too many open files")) {
      addIncident(
        "FILE_DESCRIPTOR_EXHAUSTION",
        "HIGH",
        pod,
        "Application reported too many open files.",
        "Loki"
      );
    } else if (message.includes("backoff")) {
      addIncident(
        "CONTAINER_BACKOFF",
        "HIGH",
        pod,
        "Container backoff warning detected.",
        "Loki"
      );
    }
  }

  return Array.from(incidentMap.values());
}
