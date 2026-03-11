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
