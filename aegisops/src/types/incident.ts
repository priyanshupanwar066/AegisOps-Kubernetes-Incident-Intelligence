export type IncidentSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "NORMAL";

export interface DetectedIncident {
  incidentType: string;
  severity: IncidentSeverity;
  affectedService: string;
  description: string;
  evidenceSource: string[];
  status: "OPEN";
  detectedAt: string;
  occurrenceCount: number;
}
