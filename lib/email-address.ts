import { z } from "zod";

/**
 * Tidies a typed or pasted email address. Copying from a chat or web page can bring along invisible
 * characters (\p{Cf}) or unusual spaces, which browsers keep and people can't see.
 */
export function cleanEmail(value: string): string {
  return value.replace(/\p{Cf}/gu, "").trim();
}

const MESSAGE = "Enter a valid email address";

export const emailSchema = z.string(MESSAGE).transform(cleanEmail).pipe(z.email(MESSAGE));
