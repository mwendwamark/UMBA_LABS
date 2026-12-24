"use server";

import { siteConfig } from "@/config/site";
import { budgetOptions, needOptions } from "@/content/enquiry";
import { enquirySchema, type EnquiryResult } from "./schema";

const GENERIC_FAILURE = `Something went wrong. Please email ${siteConfig.email}.`;
const MIN_SUBMIT_MS = 2500;
const RESEND_ENDPOINT = "https://api.resend.com/emails";

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function submitEnquiry(
  _previousState: EnquiryResult | null,
  formData: FormData,
): Promise<EnquiryResult> {
  const honeypot = readField(formData, "website");

  if (honeypot.trim() !== "") {
    return { ok: true };
  }

  const startedAt = Number(readField(formData, "startedAt"));

  if (
    !Number.isFinite(startedAt) ||
    startedAt <= 0 ||
    Date.now() - startedAt < MIN_SUBMIT_MS
  ) {
    return { ok: true };
  }

  const parsed = enquirySchema.safeParse({
    need: readField(formData, "need"),
    budget: readField(formData, "budget"),
    details: readField(formData, "details"),
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    phone: readField(formData, "phone"),
  });

  if (!parsed.success) {
    return { ok: false, message: GENERIC_FAILURE };
  }

  const data = parsed.data;
  const needLabel =
    needOptions.find((option) => option.value === data.need)?.label ??
    data.need;
  const budgetLabel =
    budgetOptions.find((option) => option.value === data.budget)?.label ??
    data.budget;
  const subjectName = data.name.replace(/[\r\n]+/g, " ");
  const text = [
    `Service: ${needLabel}`,
    `Budget: ${budgetLabel}`,
    `Project: ${data.details || "Not provided"}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone or WhatsApp: ${data.phone || "Not provided"}`,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[enquiry] RESEND_API_KEY is not set. Enquiry logged instead of emailed:\n${text}`,
      );
      return { ok: true };
    }

    console.error("[enquiry] RESEND_API_KEY is not set. Enquiry not sent.");
    return { ok: false, message: GENERIC_FAILURE };
  }

  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!to || !from) {
    console.error(
      "[enquiry] ENQUIRY_TO_EMAIL or ENQUIRY_FROM_EMAIL is not set.",
    );
    return { ok: false, message: GENERIC_FAILURE };
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: data.email,
        subject: `New enquiry: ${needLabel} (${subjectName})`,
        text,
      }),
    });

    if (!response.ok) {
      console.error(
        `[enquiry] Resend request failed with status ${response.status}.`,
      );
      return { ok: false, message: GENERIC_FAILURE };
    }

    return { ok: true };
  } catch (error) {
    console.error(
      "[enquiry] Resend request failed.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return { ok: false, message: GENERIC_FAILURE };
  }
}
