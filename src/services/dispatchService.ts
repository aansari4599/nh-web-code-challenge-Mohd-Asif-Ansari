import type { Clinician, DispatchResult, Lab } from "../types";
import { getDistanceInMilesUsingRandom } from "./distanceService";
export function findOptimalClinician(
  patientAddress: string,
  includeLab: boolean,
  clinicians: Clinician[],
  labs: Lab[],
): DispatchResult {
  let bestResult: DispatchResult | null = null;
  for (const clinician of clinicians) {
    const clinicianToPatient = getDistanceInMilesUsingRandom(
      clinician.address,
      patientAddress,
    );
    if (!includeLab) {
      const total = 2 * clinicianToPatient;
      const result: DispatchResult = {
        clinician,
        totalMiles: total,
        breakdown: { clinicianToPatient },
      };
      if (!bestResult || result.totalMiles < bestResult.totalMiles)
        bestResult = result;
    } else {
      for (const lab of labs) {
        const patientToLab = getDistanceInMilesUsingRandom(
          patientAddress,
          lab.address,
        );
        const labToClinician = getDistanceInMilesUsingRandom(
          lab.address,
          clinician.address,
        );
        const total = clinicianToPatient + patientToLab + labToClinician;
        const result: DispatchResult = {
          clinician,
          totalMiles: total,
          breakdown: {
            clinicianToPatient,
            patientToLab,
            labToClinician,
          },
        };
        if (!bestResult || result.totalMiles < bestResult.totalMiles)
          bestResult = result;
      }
    }
  }
  return bestResult as DispatchResult;
}
