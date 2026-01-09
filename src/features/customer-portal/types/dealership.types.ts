export interface Dealership {
  id: string;
  name: string;
  dealershipName: string;
  brand: string;
  suburb?: string;
  address: string;
  latitude: number;
  longitude: number;
  centroidId?: string;
  phoneNumber?: string;
  email?: string;
  distance?: number;
}
