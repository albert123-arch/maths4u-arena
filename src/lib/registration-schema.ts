import { z } from "zod";

export const passwordSchema = z.string().min(10).max(72).refine(value => new TextEncoder().encode(value).length <= 72);
export const usernameSchema = z.string().trim().toLowerCase().regex(/^[a-z0-9_.-]{3,64}$/);
export const registrationSchema = z.object({
  username: usernameSchema,
  password: passwordSchema,
  displayName: z.string().trim().min(2).max(160),
  email: z.email().max(191).optional(),
  locale: z.enum(["ru", "en"]).default("en"),
  accountType: z.enum(["STUDENT", "TEACHER"]).default("STUDENT"),
  courseSlugs: z.array(z.string().regex(/^[a-z0-9-]{2,120}$/)).max(12).default([]),
});
