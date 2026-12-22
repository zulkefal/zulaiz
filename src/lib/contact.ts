import { z } from "zod";

/* The four things someone can ask for. Outreach first, support last. */
export const serviceOptions = [
  "LinkedIn Outreach",
  "Appointment Setting",
  "Prospect Lists",
  "Customer Support",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid work email address."),
  company: z.string().trim().min(1, "Please tell us your company name."),
  website: z.string().trim().optional(),
  target: z
    .string()
    .trim()
    .min(3, "Please tell us who you want to reach.")
    .max(2000, "Please keep this under 2,000 characters."),
  service: z.enum(serviceOptions, { message: "Please pick a service." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
