import { describe, expect, it } from "vitest";
import { resetPasswordSchema, safeNextPath, signUpSchema } from "./schemas";

describe("safeNextPath", () => {
  it("keeps same-site paths", () => {
    expect(safeNextPath("/dashboard/jobs?tab=open")).toBe("/dashboard/jobs?tab=open");
  });

  it.each(["https://evil.example", "//evil.example", "/\\evil.example", "dashboard", null, 42])(
    "rejects %s",
    (value) => {
      expect(safeNextPath(value)).toBe("/dashboard");
    },
  );
});

describe("signUpSchema", () => {
  const valid = {
    accountType: "creative",
    displayName: "Sam Taylor",
    email: "sam@example.com",
    password: "hammer2026",
    agree: "on",
  };

  it("accepts a valid sign-up", () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a known account type", () => {
    expect(signUpSchema.safeParse({ ...valid, accountType: undefined }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...valid, accountType: "admin" }).success).toBe(false);
  });

  it("requires people to confirm their age and agree to the terms", () => {
    expect(signUpSchema.safeParse({ ...valid, agree: undefined }).success).toBe(false);
  });

  it("requires letters and digits in the password", () => {
    expect(signUpSchema.safeParse({ ...valid, password: "abcdefgh" }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...valid, password: "12345678" }).success).toBe(false);
  });

  it("trims and requires a name", () => {
    expect(signUpSchema.safeParse({ ...valid, displayName: "   " }).success).toBe(false);
  });
});

describe("resetPasswordSchema", () => {
  it("holds new passwords to the sign-up rules", () => {
    expect(resetPasswordSchema.safeParse({ tokenHash: "abc", password: "hammer2026" }).success).toBe(true);
    expect(resetPasswordSchema.safeParse({ tokenHash: "abc", password: "hammer" }).success).toBe(false);
  });

  it("needs a link", () => {
    expect(resetPasswordSchema.safeParse({ tokenHash: null, password: "hammer2026" }).success).toBe(false);
  });
});
