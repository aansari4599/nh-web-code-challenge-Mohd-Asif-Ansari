import { useState } from "react";
import "./App.css";
import type { Coordinates, DispatchResult } from "./types";
import { findOptimalClinician } from "./services/dispatchService";
import { clinicians } from "./data/clinicians";
import { labs } from "./data/labs";
import PatientForm from "./components/PatientForm";
import ResultCard from "./components/ResultCard";
import { geocodeAddress } from "./services/geocodeService";

function App() {
  const [result, setResult] = useState<DispatchResult | null>(null);

  async function handleSearch(
    location: string | Coordinates,
    labRequired: boolean,
  ) {
    const patientCoords =
      typeof location === "string" ? await geocodeAddress(location) : location;
    const bestResult = findOptimalClinician(
      patientCoords,
      labRequired,
      clinicians,
      labs,
    );
    setResult(bestResult);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center text-slate-800">
          Clinician Dispatch Dashboard
        </h1>
        <PatientForm onSearch={handleSearch} />
        <ResultCard result={result} />
      </div>
    </div>
  );
}

export default App;
