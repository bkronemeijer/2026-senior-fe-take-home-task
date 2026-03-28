import { useTravellerFormStore } from "@/store/useTravellerFormStore";
import { TravellerFormData, TripDetails } from "@/types/booking";
import React from "react";
import { Button } from "./Button";
import { FormField } from "./FormField";
import { Input } from "./Input";
import { Textarea } from "./TextArea";
import { TripSummary } from "./TripSummary";

interface TravellerFormProps {
  trip: TripDetails;
}

export function TravellerForm({ trip }: TravellerFormProps) {
  const { completeStep, travellerFormValues, setTravellerFormValues } =
    useTravellerFormStore();

  const values: Partial<TravellerFormData> = {
    numberOfTravellers: trip.defaultTravellers,
    ...travellerFormValues,
  };

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value, type } = e.target;
    const parsed = type === "number" && value !== "" ? Number(value) : value;
    setTravellerFormValues({ [name]: parsed });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Form payload:", values);
    completeStep(2);
  }

  return (
    <div className="space-y-6">
      <TripSummary trip={trip} />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" required>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                name="firstName"
                type="text"
                autoComplete="given-name"
                value={values.firstName ?? ""}
                onChange={handleChange}
              />
            )}
          </FormField>

          <FormField label="Last name" required>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                name="lastName"
                type="text"
                autoComplete="family-name"
                value={values.lastName ?? ""}
                onChange={handleChange}
              />
            )}
          </FormField>
        </div>

        <FormField label="Email address" required>
          {(fieldProps) => (
            <Input
              {...fieldProps}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email ?? ""}
              onChange={handleChange}
            />
          )}
        </FormField>

        <FormField label="Number of travellers" required>
          {(fieldProps) => (
            <Input
              {...fieldProps}
              name="numberOfTravellers"
              type="number"
              min={1}
              max={99}
              value={values.numberOfTravellers ?? ""}
              onChange={handleChange}
              className="max-w-[120px]"
            />
          )}
        </FormField>

        <FormField
          label="Phone number"
          hint="Include country code, e.g. +31 6 12345678"
        >
          {(fieldProps) => (
            <Input
              {...fieldProps}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+31 6 12345678"
              value={values.phone ?? ""}
              onChange={handleChange}
              className="max-w-[280px]"
            />
          )}
        </FormField>

        <FormField
          label="Special requests"
          hint="Dietary requirements, accessibility needs, or any other requests."
        >
          {(fieldProps) => (
            <Textarea
              {...fieldProps}
              name="specialRequests"
              rows={4}
              placeholder="Let us know if you have any special requirements…"
              value={values.specialRequests ?? ""}
              onChange={handleChange}
            />
          )}
        </FormField>

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="lg">
            Continue to confirmation →
          </Button>
        </div>
      </form>
    </div>
  );
}
