import { z } from "zod";

export const travellerFormSchema = z.object({
  firstName: z
    .string({ error: "Please fill in your first name" })
    .min(1, "Please fill in your first name"),
  lastName: z
    .string({ error: "Please fill in your last name" })
    .min(1, "Please fill in your last name"),

  email: z.email(
    "Please fill in your email address in a valid format (name@email.com)",
  ),

  numberOfTravellers: z
    .number("Please fill in the number of travellers")
    .int("Please enter a whole number")
    .min(1, "At least 1 traveller is required")
    .max(99, "Maximum 99 travellers"),

  phone: z
    .string()
    .regex(
      /^\+[1-9]\d{6,14}$/,
      "Please enter a valid international number, e.g. +44 7911 123456",
    )
    .optional()
    .or(z.literal("")),

  specialRequests: z.string().max(500, "Maximum 500 characters").optional(),
});

export type TravellerFormSchema = z.infer<typeof travellerFormSchema>;

export function getZodErrors(
  result: ReturnType<typeof travellerFormSchema.safeParse>,
): Record<string, string> {
  if (result.success) return {};
  return Object.fromEntries(
    result.error.issues.map((e) => [e.path[0], e.message]),
  );
}
