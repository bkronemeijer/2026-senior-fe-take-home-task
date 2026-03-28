export interface TripDetails {
  tripName: string;
  departureDate: string;
  destination: string;
  defaultTravellers: number;
  formIntroMessage: string;
}

export interface TravellerFormData {
  firstName: string;
  lastName: string;
  email: string;
  numberOfTravellers: number;
  phone?: string;
  specialRequests?: string;
}
