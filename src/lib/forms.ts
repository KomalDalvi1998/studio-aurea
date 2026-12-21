import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const emailSchema = z
  .string()
  .trim()
  .min(1, { message: "Email is required" })
  .email({ message: "Enter a valid email address" })
  .max(255, { message: "Email must be under 255 characters" });

const nameSchema = z
  .string()
  .trim()
  .min(2, { message: "Please enter your name" })
  .max(100, { message: "Name must be under 100 characters" });

const phoneSchema = z
  .string()
  .trim()
  .min(7, { message: "Enter a valid phone number" })
  .max(20, { message: "Phone number is too long" })
  .regex(/^[0-9+\-()\s]+$/, { message: "Phone number contains invalid characters" });

export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  project_type: z.string().trim().min(1, { message: "Select a project type" }).max(80),
  budget: z.string().trim().min(1, { message: "Select a budget range" }).max(80),
  message: z
    .string()
    .trim()
    .min(10, { message: "Tell us a little more about your project" })
    .max(2000, { message: "Message must be under 2000 characters" }),
});

export const consultationSchema = contactSchema.extend({
  location: z.string().trim().min(2, { message: "Where is the project located?" }).max(120),
  preferred_date: z.string().trim().max(20).optional().or(z.literal("")),
  preferred_time: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(2000, { message: "Message must be under 2000 characters" }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ConsultationInput = z.infer<typeof consultationSchema>;

/** Turns a ZodError into a { field: message } map for inline form errors. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export async function submitContactMessage(input: ContactInput) {
  const { error } = await supabase.from("contact_messages").insert(input);
  if (error) throw new Error(error.message);
}

export async function submitConsultationRequest(input: ConsultationInput) {
  const { error } = await supabase.from("consultation_requests").insert({
    name: input.name,
    email: input.email,
    phone: input.phone,
    project_type: input.project_type,
    budget: input.budget,
    location: input.location,
    message: input.message,
    preferred_date: input.preferred_date ? input.preferred_date : null,
    preferred_time: input.preferred_time ?? "",
  });
  if (error) throw new Error(error.message);
}

export async function subscribeToNewsletter(email: string) {
  const { error } = await supabase.from("newsletter_subscribers").insert({ email });
  if (error) {
    if (error.code === "23505") return { alreadySubscribed: true };
    throw new Error(error.message);
  }
  return { alreadySubscribed: false };
}
