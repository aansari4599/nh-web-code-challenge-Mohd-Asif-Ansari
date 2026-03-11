import { Clinician } from "./index";
export type Address = string;

export interface Clinician {
  name: string;
  address: Address;
  id?: string;
}

export interface Lab {
  name: string;
  address: Address;
  id?: string;
}

export interface DispatchResult {
  clinician: Clinician;
  totalMiles: number;
  breakdown: {
    clinicianToPatient: number;
    patientToLab?: number;
    labToClinician?: number;
  };
}
