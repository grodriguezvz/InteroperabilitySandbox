// app/page.tsx
"use client";

import { SubmitEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type VitalType = "temperature" | "pulse" | "spo2";
type DataSource = "live" | "fallback";

interface VitalReading {
  value: string;
  unit: string;
}

interface PatientInfo {
  id: string;
  name: string;
  gender: string;
  age: string;
  height: string;
  weight: string;
}

interface EncounterInfo {
  type: string;
  clinician: string;
  recordedAt: string;
  label: string;
}

interface VitalSignsMap {
  temperature: VitalReading;
  bloodPressure: VitalReading;
  pulse: VitalReading;
  spo2: VitalReading;
}

interface PatientVitalsResponse {
  source: DataSource;
  fallbackReason?: string;
  retrievedCount: number;
  generatedAt: string;
  patient: PatientInfo;
  encounter: EncounterInfo;
  vitals: VitalSignsMap;
}

interface CreateVitalResponse {
  source: DataSource;
  fallbackReason?: string;
  vitalType: VitalType;
  value: string;
  unit: string;
  observationId: string | null;
}

interface OperationOutcomeIssue {
  severity?: string;
  code?: string;
  diagnostics?: string;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  method: string;
  url: string;
  status: number | null;
  outcome: string;
  durationMs: number;
  resourceType: string | null;
  issues?: OperationOutcomeIssue[];
}

interface AuditLogsResponse {
  logs: AuditLogEntry[];
  error?: string;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export default function VitalSignsPage() {
  const [record, setRecord] = useState<PatientVitalsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(true);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const [vitalType, setVitalType] = useState<VitalType>("pulse");
  const [vitalValue, setVitalValue] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);
  const [loadingLogs, setLoadingLogs] = useState<boolean>(false);
  const [clearingLogs, setClearingLogs] = useState<boolean>(false);
  const [auditError, setAuditError] = useState<string>("");

  async function loadAuditLogs(): Promise<void> {
    setLoadingLogs(true);
    setAuditError("");

    try {
      const res = await fetch(`${API_BASE}/api/audit-logs?limit=25`, {
        cache: "no-store",
      });
      const data: AuditLogsResponse = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      setAuditLogs(Array.isArray(data.logs) ? data.logs : []);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load audit logs.";
      setAuditError(message);
    } finally {
      setLoadingLogs(false);
    }
  }

  async function handleClearLogs(): Promise<void> {
    setClearingLogs(true);
    setAuditError("");

    try {
      const res = await fetch(`${API_BASE}/api/audit-logs`, {
        method: "DELETE",
      });
      const data: { cleared?: boolean; error?: string } = await res.json();

      if (!res.ok || data.cleared === false) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      await loadAuditLogs();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to clear audit logs.";
      setAuditError(message);
    } finally {
      setClearingLogs(false);
    }
  }

  async function loadPatientVitals(): Promise<void> {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/fhir/patient-vitals`, {
        cache: "no-store",
      });
      const data: PatientVitalsResponse & { error?: string } = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      setRecord(data);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to load patient vitals.";
      setError(message);
    } finally {
      setLoading(false);
      void loadAuditLogs();
    }
  }

  useEffect(() => {
    void loadPatientVitals();
  }, []);

  async function handleVitalSubmit(
    e: SubmitEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage("");

    const numericValue = Number(vitalValue);
    if (Number.isNaN(numericValue)) {
      setStatusMessage("Enter a valid number.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/fhir/visit-vital`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vitalType,
          value: numericValue,
          patientId: record?.patient.id || "example",
        }),
      });

      const data: CreateVitalResponse & { error?: string } = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      setRecord((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          vitals: {
            ...prev.vitals,
            [data.vitalType]: {
              value: data.value,
              unit: data.unit,
            },
          },
        };
      });

      setVitalValue("");
      setStatusMessage(
        `Recorded ${data.vitalType} (${data.value} ${data.unit}) via ${data.source}.`
      );
      setIsFormOpen(false);
      void loadAuditLogs();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Could not save vital sign.";
      setStatusMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleToggleAuditPanel(): void {
    const nextOpen = !isAuditOpen;
    setIsAuditOpen(nextOpen);
    if (nextOpen) {
      void loadAuditLogs();
    }
  }

  return (
    <main style={{ maxWidth: 680, margin: "2rem auto", padding: "0 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <h1>Patient Vital Signs</h1>
        <button
          type="button"
          onClick={() => void loadPatientVitals()}
          disabled={loading}
        >
          {loading ? "Syncing..." : "Refresh Vitals"}
        </button>
      </div>

      {error && <p role="alert">{error}</p>}
      {statusMessage && <p>{statusMessage}</p>}

      {record && (
        <section
          style={{
            border: "1px solid #d4d4d8",
            borderRadius: 12,
            padding: "1rem",
            marginTop: "1rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{record.patient.name}</strong> · {record.patient.gender},{" "}
              {record.patient.age}
              <div>
                <small>
                  Source: {record.source} · {record.encounter.label}
                </small>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsDetailsOpen((prev) => !prev)}
            >
              {isDetailsOpen ? "Collapse" : "Expand"}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {isDetailsOpen && (
              <motion.div
                key="vitals-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                style={{ overflow: "hidden" }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "0.75rem",
                    marginTop: "1rem",
                  }}
                >
                  <div>
                    <div>Temperature</div>
                    <strong>
                      {record.vitals.temperature.value}{" "}
                      {record.vitals.temperature.unit}
                    </strong>
                  </div>
                  <div>
                    <div>Pulse</div>
                    <strong>
                      {record.vitals.pulse.value} {record.vitals.pulse.unit}
                    </strong>
                  </div>
                  <div>
                    <div>SpO2</div>
                    <strong>
                      {record.vitals.spo2.value} {record.vitals.spo2.unit}
                    </strong>
                  </div>
                  <div>
                    <div>Blood Pressure</div>
                    <strong>
                      {record.vitals.bloodPressure.value}{" "}
                      {record.vitals.bloodPressure.unit}
                    </strong>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ marginTop: "1rem" }}>
            <button
              type="button"
              onClick={() => setIsFormOpen((prev) => !prev)}
            >
              {isFormOpen ? "Hide Vital Form" : "Log New Vital"}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {isFormOpen && (
              <motion.form
                key="vital-form"
                onSubmit={(e) => void handleVitalSubmit(e)}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                style={{ overflow: "hidden", marginTop: "0.75rem" }}
              >
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <select
                    value={vitalType}
                    onChange={(e) => setVitalType(e.target.value as VitalType)}
                  >
                    <option value="temperature">Temperature (8310-5)</option>
                    <option value="pulse">Pulse (8867-4)</option>
                    <option value="spo2">SpO2 (2708-6)</option>
                  </select>
                  <input
                    type="number"
                    step="any"
                    required
                    placeholder="Enter value"
                    value={vitalValue}
                    onChange={(e) => setVitalValue(e.target.value)}
                  />
                  <button type="submit" disabled={submitting}>
                    {submitting ? "Saving..." : "Save Vital"}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      )}

      <section
        style={{
          border: "1px solid #d4d4d8",
          borderRadius: 12,
          padding: "1rem",
          marginTop: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <strong>FHIR Audit Logs ({auditLogs.length})</strong>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="button"
              onClick={() => void handleClearLogs()}
              disabled={clearingLogs || loadingLogs || auditLogs.length === 0}
            >
              {clearingLogs ? "Clearing..." : "Clear Logs"}
            </button>
            <button
              type="button"
              onClick={() => void loadAuditLogs()}
              disabled={loadingLogs || clearingLogs}
            >
              {loadingLogs ? "Loading..." : "Reload Logs"}
            </button>
            <button type="button" onClick={handleToggleAuditPanel}>
              {isAuditOpen ? "Collapse Logs" : "Expand Logs"}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isAuditOpen && (
            <motion.div
              key="audit-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              {auditError && <p role="alert">{auditError}</p>}

              {!auditError && auditLogs.length === 0 && !loadingLogs && (
                <p style={{ marginTop: "0.75rem" }}>No audit entries recorded yet.</p>
              )}

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0.75rem 0 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                {auditLogs.map((entry) => (
                  <li
                    key={entry.id}
                    style={{
                      border: "1px solid #e4e4e7",
                      borderRadius: 8,
                      padding: "0.65rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    <div>
                      <strong>{entry.action}</strong> · {entry.method} ·{" "}
                      <span>{entry.outcome}</span> ({entry.durationMs}ms)
                    </div>
                    <div>
                      <small>{entry.url}</small>
                    </div>
                    {entry.issues?.[0]?.diagnostics && (
                      <div>
                        <small>Issue: {entry.issues[0].diagnostics}</small>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}