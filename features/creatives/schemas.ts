import { z } from "zod";
import { emailSchema } from "@/lib/email-address";

export const CREATIVE_SERVICES = [
  "Graphic design",
  "Branding & logos",
  "Illustration",
  "Photography",
  "Videography",
  "Video editing",
  "Animation",
  "Web design",
  "Social media content",
  "Copywriting",
  "Music & audio",
  "Fashion & styling",
  "Hair & makeup",
  "Art & craft",
] as const;

export const MAX_SERVICES = 8;

export const creativeProfileSchema = z.object({
  about: z
    .string()
    .trim()
    .min(30, "Tell people a little more: at least 30 characters")
    .max(1000, "Keep it to 1,000 characters or fewer"),
  services: z
    .array(z.string().trim().min(1).max(40, "Keep each service to 40 characters or fewer"))
    .transform((services) => [...new Set(services)])
    .pipe(
      z
        .array(z.string())
        .min(1, "Choose at least one service")
        .max(MAX_SERVICES, `Choose up to ${MAX_SERVICES} services`),
    ),
  location: z.string().trim().min(2, "Enter your town or city").max(80, "Keep it to 80 characters or fewer"),
});

// People often paste links without the https:// part.
const link = (message: string) =>
  z
    .string()
    .trim()
    .transform((value) => (value && !/^[a-z][a-z0-9+.-]*:/i.test(value) ? `https://${value}` : value))
    .pipe(
      z.union([
        z.literal(""),
        z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: message }).max(300, "That link is too long"),
      ]),
    )
    .transform((value) => value.replace(/^http:/i, "https:") || null);

export const videoSchema = z.object({
  videoUrl: link("Enter a full link, like https://youtube.com/yourchannel"),
});

export const contactSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[\d\s()-]{7,30})?$/, "Enter a valid phone number")
    .transform((value) => value || null),
  email: z.union([z.literal(""), emailSchema]).transform((value) => value || null),
  website: link("Enter a full link, like https://yourname.co.uk"),
});
