import { useState } from "react";
interface Props {
  onSearch: (address: string, labRequired: boolean) => void;
}

export default function PatientForm({ onSearch }: Props) {
  const [address, setAddress] = useState("");
  const [labRequired, setLabRequired] = useState(false);

  return (
    <div>
      <h2>Patient Details</h2>

      <input
        type="text"
        placeholder="Enter patient address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={labRequired}
          onChange={(e) => setLabRequired(e.target.checked)}
        />
        Lab Drop-off Required
      </label>

      <button onClick={() => onSearch(address, labRequired)}>
        Find Optimal Clinician
      </button>
    </div>
  );
}
