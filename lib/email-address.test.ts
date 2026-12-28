import { describe, expect, it } from "vitest";
import { emailSchema } from "./email-address";

describe("emailSchema", () => {
  it.each([
    ["a normal address", "sam@example.com"],
    ["spaces around it", "  sam@example.com\n"],
    ["a non-breaking space", "sam@example.com\u00a0"],
    ["a zero-width space", "\u200bsam@example.com"],
    ["a word joiner in the middle", "sam@\u2060example.com"],
    ["direction marks", "\u202asam@example.com\u202c"],
  ])("accepts %s", (_name, value) => {
    expect(emailSchema.parse(value)).toBe("sam@example.com");
  });

  it.each(["", "sam", "sam@example", "sam@@example.com", "sam smith@example.com", undefined])("refuses %j", (value) => {
    const result = emailSchema.safeParse(value);
    expect(result.error?.issues[0].message).toBe("Enter a valid email address");
  });
});
