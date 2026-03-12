export type Address = string;

export interface Clinician {
  name: string;
  address: Address;
  lat: number;
  lng: number;
}

export interface Lab {
  name: string;
  address: Address;
  lat: number;
  lng: number;
}

export interface Coordinates {
  lat: number;
  lng: number;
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
