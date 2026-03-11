import type { DispatchResult } from "../types";

interface Props {
  result: DispatchResult | null;
}

export default function ResultCard({ result }: Props) {
  if (!result) return null;
  return (
    <div>
      <h2>Best Clinician</h2>

      <p>Name: {result.clinician.name}</p>

      <p>Estimated Distance: {result.totalMiles} miles</p>
    </div>
  );
}
