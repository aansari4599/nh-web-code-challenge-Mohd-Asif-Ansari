import type { Clinician, Coordinates, DispatchResult, Lab } from "../types";
import { getDistanceHaversine } from "./distanceService";
export function findOptimalClinician(
  patientAddress: Coordinates,
  includeLab: boolean,
  clinicians: Clinician[],
  labs: Lab[],
): DispatchResult {
  let bestResult: DispatchResult | null = null;
  for (const clinician of clinicians) {
    const clinicianAddress: Coordinates = {
      lat: clinician.lat,
      lng: clinician.lng,
    };
    const clinicianToPatient = getDistanceHaversine(
      clinicianAddress,
      patientAddress,
    );
    if (!includeLab) {
      const totalMiles = 2 * clinicianToPatient;
      const result: DispatchResult = {
        clinician,
        totalMiles,
        breakdown: { clinicianToPatient },
      };
      if (!bestResult || result.totalMiles < bestResult.totalMiles)
        bestResult = result;
    } else {
      for (const lab of labs) {
        const labAddress: Coordinates = {
          lat: lab.lat,
          lng: lab.lng,
        };
        const patientToLab = getDistanceHaversine(patientAddress, labAddress);
        const labToClinician = getDistanceHaversine(
          labAddress,
          clinicianAddress,
        );
        const totalMiles = clinicianToPatient + patientToLab + labToClinician;
        const result: DispatchResult = {
          clinician,
          totalMiles,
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
