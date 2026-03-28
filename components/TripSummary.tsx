import { TripDetails } from "@/types/booking";
import React from "react";

interface TripSummaryProps {
  trip: TripDetails;
}

export function TripSummary({ trip }: TripSummaryProps) {
  return (
    <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-5 py-4">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-emerald-600">
        Your trip
      </p>
      <h2 className="text-base font-semibold text-stone-800">
        {trip.tripName}
      </h2>
      <p className="text-sm text-stone-500">
        {trip.destination} · Departing {trip.departureDate}
      </p>
      {trip.formIntroMessage && (
        <p className="mt-3 text-sm text-stone-600 border-t border-emerald-100 pt-3">
          {trip.formIntroMessage}
        </p>
      )}
    </div>
  );
}
