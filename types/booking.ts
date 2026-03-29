import { travellerFormSchema } from "@/lib/validation";
import z from "zod";

export interface TripDetails {
  tripName: string;
  departureDate: string;
  destination: string;
  defaultTravellers: number;
}

export type TravellerFormData = z.infer<typeof travellerFormSchema>;
