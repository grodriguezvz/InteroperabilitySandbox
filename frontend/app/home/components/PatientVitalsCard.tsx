"use client";

export interface PatientInfo {
  id: string;
  fhirId: string;
  name: string;
  dob: string;
  age: number;
  sex: "Female" | "Male" | "Other" | "Unknown";
  mrn: string;
  status: "Active" | "Inactive" | "Discharged";
}

export interface VitalsSnapshot {
  recordedAt: string;
  bloodPressure: string;
  heartRate: string;
  respiratoryRate: string;
  temperature: string;
  spo2: string;
  weight: string;
  painScore: string;
}

interface VitalItem {
  label: string;
  value: string;
  code: string;
}

export interface PatientVitalsCardProps {
  patient?: PatientInfo;
  vitals?: VitalsSnapshot;
}

const DEFAULT_PATIENT: PatientInfo = {
  id: "PAT-10482",
  fhirId: "8f3a92c1-4b2e-4d10-9a71-3c8e21b04912",
  name: "Elena Morales",
  dob: "1954-06-18",
  age: 72,
  sex: "Female",
  mrn: "MRN-88412",
  status: "Active",
};

const DEFAULT_VITALS: VitalsSnapshot = {
  recordedAt: "2026-12-01 14:15 AST",
  bloodPressure: "124/78 mmHg",
  heartRate: "72 bpm",
  respiratoryRate: "16 breaths/min",
  temperature: "98.4 °F (36.9 °C)",
  spo2: "98%",
  weight: "148 lbs (67.1 kg)",
  painScore: "1 / 10",
};

export default function PatientVitalsCard({
  patient = DEFAULT_PATIENT,
  vitals = DEFAULT_VITALS,
}: PatientVitalsCardProps) {
  const vitalItems: VitalItem[] = [
    { label: "Blood Pressure", value: vitals.bloodPressure, code: "85354-9" },
    { label: "Heart Rate", value: vitals.heartRate, code: "8867-4" },
    { label: "Resp. Rate", value: vitals.respiratoryRate, code: "9279-1" },
    { label: "Temperature", value: vitals.temperature, code: "8310-5" },
    { label: "SpO2", value: vitals.spo2, code: "2708-6" },
    { label: "Weight", value: vitals.weight, code: "29463-7" },
    { label: "Pain Score", value: vitals.painScore, code: "72514-3" },
  ];

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
      {/* Slim Patient Header */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-slate-100 pb-2.5">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-slate-900">{patient.name}</h2>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium leading-none text-emerald-700">
              {patient.status}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            DOB: <span className="font-medium text-slate-800">{patient.dob}</span> ({patient.age} yrs) •{" "}
            Sex: <span className="font-medium text-slate-800">{patient.sex}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[11px] text-slate-500">
          <span>
            MRN: <strong className="font-semibold text-slate-700">{patient.mrn}</strong>
          </span>
          <span>FHIR ID: {patient.fhirId}</span>
        </div>
      </div>

      {/* Slim Vitals Section */}
      <div className="mt-2.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Latest Vitals
          </h3>
          <span className="font-mono text-[11px] text-slate-400">
            Recorded: {vitals.recordedAt}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {vitalItems.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-slate-100 bg-slate-50/70 px-2.5 py-2"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate text-[11px] font-medium text-slate-500">
                  {item.label}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-slate-400">
                  {item.code}
                </span>
              </div>
              <div className="mt-1 font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}