import { z } from "zod";

export const createChildSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z
    .number()
    .int()
    .min(0, "Age must be 0+")
    .max(17, "Age must be under 18"),
  gender: z.enum(["male", "female"], { message: "Gender is required" }),
  needs: z.string().default(""),
  preferences: z.string().default(""),
  photo_url: z.string().default(""),
});

export type CreateChildInput = z.infer<typeof createChildSchema>;

export const createAdopterSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().min(1, "Address is required"),
  occupation: z.string().min(1, "Occupation is required"),
  income: z.number().positive("Income must be positive"),
  has_criminal_record: z.boolean(),
  motivation: z
    .string()
    .min(
      10,
      "Please provide at least 10 characters explaining your motivation",
    ),
});

export type CreateAdopterInput = z.infer<typeof createAdopterSchema>;

export const createAdoptionRequestSchema = z.object({
  child_id: z.string().uuid("Invalid child ID"),
  adopter_id: z.string().uuid("Invalid adopter ID"),
  notes: z.string().default(""),
});

export type CreateAdoptionRequestInput = z.infer<
  typeof createAdoptionRequestSchema
>;
