import { useState } from "react";
import useGeolocation from "../hooks/useGeolocation";
import type { Coordinates } from "../types";

interface Props {
  onSearch: (location: Coordinates | string, labRequired: boolean) => void;
}

export default function PatientForm({ onSearch }: Props) {
  const [address, setAddress] = useState("");
  const [labRequired, setLabRequired] = useState(false);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);

  const { location, loading, getLocation } = useGeolocation();
  const locationValue =
    location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : "";
  const inputValue = useCurrentLocation ? locationValue : address;

  function handleLocationToggle(checked: boolean) {
    setUseCurrentLocation(checked);
    if (checked && !location) {
      void getLocation();
    }
  }

  return (
    <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold text-slate-700">Patient Details</h2>

      <div className="space-y-2">
        <label className="text-sm text-slate-600">Patient Address</label>

        <input
          type="text"
          placeholder={
            useCurrentLocation ?
              "Fetching your location..."
            : "Enter patient address"
          }
          value={inputValue}
          onChange={(e) => {
            setUseCurrentLocation(false);
            setAddress(e.target.value);
          }}
          readOnly={useCurrentLocation}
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

      <label className="inline-flex items-center gap-2 text-slate-700">
        <input
          type="checkbox"
          checked={useCurrentLocation}
          onChange={(e) => handleLocationToggle(e.target.checked)}
          disabled={loading}
          className="h-4 w-4"
        />
        {loading ? "Getting location..." : "Use Current Location"}
      </label>

      <button
        onClick={() => {
          if (useCurrentLocation && location) {
            onSearch(location, labRequired);
          } else {
            onSearch(address, labRequired);
          }
        }}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        Find Optimal Clinician
      </button>
    </div>
  );
}
