import { useState } from "react";
interface Props {
  onSearch: (address: string, labRequired: boolean) => void;
}

export default function PatientForm({ onSearch }: Props) {
  const [address, setAddress] = useState("");
  const [labRequired, setLabRequired] = useState(false);

  return (
    <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-700">Patient Details</h2>

      <div className="space-y-2">
        <label className="text-sm text-slate-600">Patient Address</label>

        <input
          type="text"
          placeholder="Enter patient address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <label className="flex items-center gap-2 text-slate-700">
        <input
          type="checkbox"
          checked={labRequired}
          onChange={(e) => setLabRequired(e.target.checked)}
          className="h-4 w-4"
        />
        Lab Drop-off Required
      </label>

      <button
        onClick={() => onSearch(address, labRequired)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        Find Optimal Clinician
      </button>
    </div>
  );
}
