import type { DispatchResult } from "../types";

interface Props {
  result: DispatchResult | null;
}

export default function ResultCard({ result }: Props) {
  if (!result) return null;
  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <h2 className="text-xl font-semibold text-slate-700 mb-4">
        Optimal Clinician
      </h2>

      <div className="space-y-2">
        <p className="text-lg">
          <span className="font-medium">Name:</span> {result.clinician.name}
        </p>

        <p className="text-lg">
          <span className="font-medium">Estimated Distance:</span>{" "}
          {Number(result.totalMiles).toFixed(2)} miles
        </p>
      </div>
    </div>
  );
}
