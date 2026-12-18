import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be 100 characters or fewer")
    .regex(/^[^\r\n]+$/, "Please enter your name on one line"),
  email: z.string().trim().max(254, "Email address is too long").email("Please enter a valid email address"),
  message: z.string().trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be 5,000 characters or fewer"),
});

export type ContactFieldErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;
