import { z } from "zod";

// Shared by the form (client) and the API route (server).
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  message: z.string().trim().min(20, "Please write at least 20 characters.").max(4000, "Please keep it under 4000 characters."),
  website: z.string().max(200).optional(),        // honeypot: real users leave it empty; the route silently drops filled ones
  openedAt: z.number().int(),                      // when the form was shown, ms epoch
  turnstileToken: z.string().max(4096).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
