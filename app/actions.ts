"use server";

import { site } from "@/lib/site";
import { enquiryTopics } from "@/lib/treatments";

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<EnquiryField, string>> }
  | { status: "sent"; name: string }
  | { status: "fallback"; mailto: string };

type EnquiryField = "name" | "email" | "phone" | "topic" | "message" | "consent";

const MAX = { name: 100, email: 200, phone: 40, message: 3000 };

/**
 * Handles appointment enquiries. This is an enquiry, not a booking:
 * the practice contacts the patient to arrange a time.
 *
 * Delivery: set RESEND_API_KEY, ENQUIRY_TO_EMAIL and ENQUIRY_FROM_EMAIL to send
 * by email through Resend. Without them, the form never pretends to have sent:
 * it hands the patient a pre-filled email to send themselves.
 */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this in
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "sent", name: "" };
  }

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const data = {
    name: get("name").slice(0, MAX.name),
    email: get("email").slice(0, MAX.email),
    phone: get("phone").slice(0, MAX.phone),
    topic: get("topic"),
    preferred: get("preferred").slice(0, 60),
    patientType: get("patientType").slice(0, 30),
    message: get("message").slice(0, MAX.message),
    consent: formData.get("consent") === "on",
    marketing: formData.get("marketing") === "on",
  };

  const fieldErrors: Partial<Record<EnquiryField, string>> = {};
  if (data.name.length < 2) fieldErrors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) fieldErrors.email = "Please enter a valid email address.";
  if (data.phone && !/^[+()\d\s-]{7,}$/.test(data.phone)) fieldErrors.phone = "Please check your phone number.";
  if (!enquiryTopics.includes(data.topic)) fieldErrors.topic = "Please choose what your enquiry is about.";
  if (!data.consent) fieldErrors.consent = "We need your consent to reply to your enquiry.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const subject = `Website enquiry: ${data.topic} (${data.name})`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not given"}`,
    `Enquiry about: ${data.topic}`,
    `Preferred time: ${data.preferred || "No preference"}`,
    `Patient: ${data.patientType || "Not stated"}`,
    `Happy to receive marketing: ${data.marketing ? "Yes" : "No"}`,
    "",
    data.message || "(No message)",
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (key && to && from) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: data.email, subject, text: body }),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
      return { status: "sent", name: data.name.split(" ")[0] };
    } catch (err) {
      console.error("Enquiry delivery failed", err);
      return {
        status: "error",
        message: `Sorry, we couldn't send your enquiry just now. Please call us on ${site.phone.display} or email ${site.email}.`,
      };
    }
  }

  return {
    status: "fallback",
    mailto: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
