import { TripDetails } from "../types/booking";

const trips: Record<string, TripDetails> = {
  "cr-001": {
    tripName: "Costa Rica Adventure",
    destination: "San José, Costa Rica",
    departureDate: "12 Aug 2025",
    defaultTravellers: 2,
  },
  "ki-002": {
    tripName: "Kiribati Explorer",
    destination: "Banana, Kiribati",
    departureDate: "3 Mar 2026",
    defaultTravellers: 4,
  },
  "uk-001": {
    tripName: "United Kingdom Tour",
    destination:
      "Llanfairpwllgwyngyll­gogerychwyrndrobwllllantysiliogogogoch, Wales",
    departureDate: "17 Apr 2026",
    defaultTravellers: 2,
  },
};

export async function fetchTripById(id: string): Promise<TripDetails | null> {
  // Simulates latency
  await new Promise((res) => setTimeout(res, 50));

  return trips[id] ?? null;
}
