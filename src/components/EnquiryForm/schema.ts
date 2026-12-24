import { z } from "zod";
import {
  budgetOptions,
  needOptions,
  MAX_DETAILS_LENGTH,
} from "@/content/enquiry";

const needValues = needOptions.map((option) => option.value) as [
  (typeof needOptions)[number]["value"],
  ...(typeof needOptions)[number]["value"][],
];

const budgetValues = budgetOptions.map((option) => option.value) as [
  (typeof budgetOptions)[number]["value"],
  ...(typeof budgetOptions)[number]["value"][],
];

export const needSchema = z.enum(needValues, {
  message: "Choose what you need.",
});

export const budgetSchema = z.enum(budgetValues, {
  message: "Choose a rough budget.",
});

export const detailsSchema = z
  .string()
  .trim()
  .max(
    MAX_DETAILS_LENGTH,
    `Keep your project note under ${MAX_DETAILS_LENGTH} characters.`,
  );

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Enter your name (2 to 80 characters).")
  .max(80, "Enter your name (2 to 80 characters).");

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(254, "Enter a valid email address.")
  .pipe(z.email("Enter a valid email address."));

export const phoneSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^[0-9+\- ]{7,20}$/.test(value),
    "Enter 7 to 20 characters using digits, spaces, + or -.",
  );

export const enquirySchema = z.object({
  need: needSchema,
  budget: budgetSchema,
  details: detailsSchema,
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryValues;
export type EnquiryResult =
  | { ok: true }
  | { ok: false; message: string };
