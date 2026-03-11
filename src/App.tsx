import { useState } from "react";
import "./App.css";
import type { DispatchResult } from "./types";
import { findOptimalClinician } from "./services/dispatchService";
import { clinicians } from "./data/clinicians";
import { labs } from "./data/labs";
import PatientForm from "./components/PatientForm";
import ResultCard from "./components/ResultCard";

function App() {
  const [result, setResult] = useState<DispatchResult | null>(null);

  function handleSearch(address: string, labRequired: boolean) {
    const bestResult = findOptimalClinician(
      address,
      labRequired,
      clinicians,
      labs,
    );
    setResult(bestResult);
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Clinician Dispatch Dashboard</h1>

      <PatientForm onSearch={handleSearch} />

      <ResultCard result={result} />
    </div>
  );
}

export default App;
