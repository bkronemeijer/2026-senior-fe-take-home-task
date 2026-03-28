import { getZodErrors, travellerFormSchema } from "@/lib/validation";
import { useTravellerFormStore } from "@/store/useTravellerFormStore";
import { TravellerFormData, TripDetails } from "@/types/booking";
import React, { useRef, useState } from "react";
import { Button } from "./Button";
import { FormField } from "./FormField";
import { Input } from "./Input";
import { Textarea } from "./TextArea";
import { TripSummary } from "./TripSummary";

interface TravellerFormProps {
  trip: TripDetails;
}

type FormErrors = Partial<Record<keyof TravellerFormData, string>>;

export function TravellerForm({ trip }: TravellerFormProps) {
  const { completeStep, travellerFormValues, setTravellerFormValues } =
    useTravellerFormStore();

  const values: Partial<TravellerFormData> = {
    numberOfTravellers: trip.defaultTravellers,
    ...travellerFormValues,
  };

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const fieldRefs = useRef<
    Partial<Record<keyof TravellerFormData, HTMLElement | null>>
  >({});

  function setFieldRef(name: keyof TravellerFormData) {
    return (el: HTMLElement | null) => {
      fieldRefs.current[name] = el;
    };
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value, type } = e.target;
    const parsed = type === "number" && value !== "" ? Number(value) : value;
    setTravellerFormValues({ [name]: parsed });

    // Clear the error for this field once the user starts correcting it,
    // but only after the first submit
    if (submitted) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);

    const payload = {
      ...values,
      phone: values.phone,
      specialRequests: values.specialRequests,
    };

    const result = travellerFormSchema.safeParse(payload);

    if (!result.success) {
      const fieldErrors = getZodErrors(result);
      setErrors(fieldErrors as FormErrors);

      // Move focus to the first invalid field for keyboard/screen reader users
      const firstErrorKey = Object.keys(
        fieldErrors,
      )[0] as keyof TravellerFormData;
      fieldRefs.current[firstErrorKey]?.focus();
      return;
    }

    console.log("Form payload:", result.data);
    completeStep(2);
  }

  return (
    <div className="space-y-6">
      <TripSummary trip={trip} />

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Traveller details"
        className="space-y-5"
      >
        <p className="sr-only">
          Fields marked with an asterisk (*) are required.
        </p>
        <p className="text-xs text-stone-400" aria-hidden="true">
          * Required fields
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="First name" required error={errors.firstName}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                ref={setFieldRef("firstName") as React.Ref<HTMLInputElement>}
                name="firstName"
                type="text"
                autoComplete="given-name"
                hasError={!!errors.firstName}
                value={values.firstName ?? ""}
                onChange={handleChange}
              />
            )}
          </FormField>

          <FormField label="Last name" required error={errors.lastName}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                ref={setFieldRef("lastName") as React.Ref<HTMLInputElement>}
                name="lastName"
                type="text"
                autoComplete="family-name"
                hasError={!!errors.lastName}
                value={values.lastName ?? ""}
                onChange={handleChange}
              />
            )}
          </FormField>
        </div>

        <FormField label="Email address" required error={errors.email}>
          {(fieldProps) => (
            <Input
              {...fieldProps}
              ref={setFieldRef("email") as React.Ref<HTMLInputElement>}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              hasError={!!errors.email}
              value={values.email ?? ""}
              onChange={handleChange}
            />
          )}
        </FormField>

        <FormField
          label="Number of travellers"
          required
          error={errors.numberOfTravellers}
        >
          {(fieldProps) => (
            <Input
              {...fieldProps}
              ref={
                setFieldRef("numberOfTravellers") as React.Ref<HTMLInputElement>
              }
              name="numberOfTravellers"
              type="number"
              inputMode="numeric"
              min={1}
              max={99}
              hasError={!!errors.numberOfTravellers}
              value={values.numberOfTravellers ?? ""}
              onChange={handleChange}
              className="max-w-[120px]"
            />
          )}
        </FormField>

        <FormField
          label="Phone number"
          hint="Include country code, e.g. +31 6 12345678"
          error={errors.phone}
        >
          {(fieldProps) => (
            <Input
              {...fieldProps}
              ref={setFieldRef("phone") as React.Ref<HTMLInputElement>}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              hasError={!!errors.phone}
              placeholder="+44 7911 123456"
              value={values.phone ?? ""}
              onChange={handleChange}
              className="max-w-[280px]"
            />
          )}
        </FormField>

        <FormField
          label="Special requests"
          hint="Dietary requirements, accessibility needs, or any other requests."
          error={errors.specialRequests}
        >
          {(fieldProps) => (
            <Textarea
              {...fieldProps}
              ref={
                setFieldRef("specialRequests") as React.Ref<HTMLTextAreaElement>
              }
              name="specialRequests"
              rows={4}
              hasError={!!errors.specialRequests}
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
