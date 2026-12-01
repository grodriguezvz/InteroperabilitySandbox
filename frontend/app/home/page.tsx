import React from 'react'
import PatientVitalsCard, {
  type PatientInfo,
  type VitalsSnapshot,
} from "./components/PatientVitalsCard";
import SandboxHeader from './components/SanboxHeader';
import {
  UserSearch,
  RefreshCw,
  Thermometer,
  Activity,
  HeartPulse,
  Droplets,
  Stethoscope,
  CalendarClock,
  UserCheck,
} from "lucide-react";
import VitalSignsPage from './components/VitalSignsPage';

export default function Home() {
  const samplePatient: PatientInfo = {
    id: "PAT-20911",
    fhirId: "c41b7e02-9a14-48d2-b310-77f18c920a54",
    name: "Carlos Rivera",
    dob: "1949-11-03",
    age: 77,
    sex: "Male",
    mrn: "MRN-91044",
    status: "Active",
  };

  const sampleVitals: VitalsSnapshot = {
    recordedAt: "2026-12-01 14:30 AST",
    bloodPressure: "132/82 mmHg",
    heartRate: "76 bpm",
    respiratoryRate: "18 breaths/min",
    temperature: "98.6 °F (37.0 °C)",
    spo2: "97%",
    weight: "172 lbs (78.0 kg)",
    painScore: "2 / 10",
  };

  const VITAL_CARD_STYLE =
    "flex border border-gray-300 p-1 items-center rounded-lg px-[10px] m-1";

  const VITAL_ICON = "text-[#607D8B]";

  return (
    <main className="min-h-screen bg-slate-100 ">
      <SandboxHeader environment="Sandbox" fhirVersion="FHIR R4" />
      <div className="p-3">
        {/* <PatientVitalsCard patient={samplePatient} vitals={sampleVitals} /> */}
        <div className="bg-white p-2 border border-gray-300 rounded-md mt-1">
          <div className="flex mb-3">
            <UserSearch className="h-4 w-4 text-teal-800 mr-2" />
            <button>
                <p className="text-sm text-teal-800 underline mr-2">
                Generate testing patients vital signs
                </p>
            </button>
            <div
              role="status"
              aria-label="Loading"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-teal-600"
            />
          </div>
          <p className="text-xs mb-2">
            Retrieved 2 results - Generated at 2020/02/20 12:02:30 pm
          </p>
          <p className="text-md">Anderson Mathews Menec</p>
          <div className="flex items-center">
            <p className="text-xs text-gray-600">Male</p>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <p className="text-xs text-gray-600">34 years old</p>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <p className="text-xs text-gray-600">6&apos;02&quot;</p>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <p className="text-xs text-gray-600">202 lbs</p>
          </div>

          {/* Encounter / Visit Context Strip */}
          <div className="flex flex-wrap items-center mt-2 pt-2 border-t border-gray-200 gap-y-1">
            <span className="inline-flex items-center text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded px-1.5 py-0.5">
              <Stethoscope className="h-3 w-3 mr-1" />
              Regular Clinical Visit
            </span>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <span className="inline-flex items-center text-xs text-gray-600">
              <UserCheck className="h-3 w-3 mr-1 text-gray-500" />
              Recorded by: <span className="font-medium text-gray-800 ml-1">RN Elena Morales</span>
            </span>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <span className="inline-flex items-center text-xs text-gray-600">
              <CalendarClock className="h-3 w-3 mr-1 text-gray-500" />
              2020/02/20 11:45 am
            </span>
            <div className="h-1 w-1 rounded-xl bg-gray-400 mr-2 ml-2"></div>
            <p className="text-xs text-gray-500">Encounter #ENC-40812 · Outpatient</p>
          </div>

          <div className="flex mt-2 p-1 flex-wrap">
            <div className={VITAL_CARD_STYLE}>
              <Thermometer className={VITAL_ICON} />
              <div className="ml-2">
                <p className="text-xs text-gray-600">Temperature</p>
                <div className="flex items-end">
                  <p>36.9°</p>
                  <p className="text-xs ml-1">celsius</p>
                </div>
              </div>
            </div>
            <div className={VITAL_CARD_STYLE}>
              <Activity className={VITAL_ICON} />
              <div className="ml-2">
                <p className="text-xs text-gray-600">Blood presure</p>
                <div className="flex items-end">
                  <p>120/80</p>
                  <p className="text-xs ml-1">mmHg</p>
                </div>
              </div>
            </div>
            <div className={VITAL_CARD_STYLE}>
              <HeartPulse className={VITAL_ICON} />
              <div className="ml-2">
                <p className="text-xs text-gray-600">Pulse</p>
                <div className="flex items-end">
                  <p>68</p>
                  <p className="text-xs ml-1">BPM</p>
                </div>
              </div>
            </div>
            <div className={VITAL_CARD_STYLE}>
              <Droplets className={VITAL_ICON} />
              <div className="ml-2">
                <p className="text-xs text-gray-600">SpO2</p>
                <div className="flex items-end">
                  <p>98</p>
                  <p className="text-xs ml-1">%</p>
                </div>
              </div>
            </div>
          </div>

          <p className='text-xs'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus.</p>
        </div>
      </div>
    </main>
  );
}