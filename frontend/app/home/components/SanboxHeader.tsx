"use client";

export interface SandboxHeaderProps {
  environment?: "Sandbox" | "Staging" | "Production";
  fhirVersion?: string;
}

export default function SandboxHeader({
  environment = "Sandbox",
  fhirVersion = "FHIR R4",
}: SandboxHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div className="flex flex-col flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <div className="flex items-center gap-1.5">
            <h1 className="text-md font-semibold tracking-tight">
              CMS Interoperability Test Portal
            </h1>
            <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.2 font-mono text-[11px] font-medium leading-4 text-amber-800">
              {environment}
            </span>
          </div>
          <p className="text-xs">
            Developer sandbox for validating CMS Interoperability APIs, patient data exchange, and clinical payloads.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-slate-500">
          <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {fhirVersion}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
            Test Data Only
          </span>
        </div>
      </div>
    </header>
  );
}