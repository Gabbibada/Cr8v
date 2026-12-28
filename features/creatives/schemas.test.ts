import { describe, expect, it } from "vitest";
import { contactSchema, creativeProfileSchema, videoSchema } from "./schemas";

const about = "I photograph weddings and small businesses across Yorkshire.";

describe("creativeProfileSchema", () => {
  it("trims, and removes repeated services", () => {
    const result = creativeProfileSchema.parse({
      about: `  ${about} `,
      services: ["Photography", "Photography", "Zines"],
      location: " Sheffield ",
    });
    expect(result).toEqual({ about, services: ["Photography", "Zines"], location: "Sheffield" });
  });

  it("needs at least one service and at most eight", () => {
    const parse = (services: string[]) =>
      creativeProfileSchema.safeParse({ about, services, location: "Leeds" }).success;
    expect(parse([])).toBe(false);
    expect(parse(Array.from({ length: 8 }, (_, i) => `Service ${i}`))).toBe(true);
    expect(parse(Array.from({ length: 9 }, (_, i) => `Service ${i}`))).toBe(false);
  });
});

describe("videoSchema", () => {
  const parse = (videoUrl: string) => videoSchema.safeParse({ videoUrl });

  it("adds https:// when it's missing", () => {
    expect(parse("youtube.com/@cara").data).toEqual({ videoUrl: "https://youtube.com/@cara" });
    expect(parse("http://vimeo.com/1").data).toEqual({ videoUrl: "https://vimeo.com/1" });
  });

  it("clears an empty link", () => {
    expect(parse("  ").data).toEqual({ videoUrl: null });
  });

  it("refuses anything that isn't a web link", () => {
    expect(parse("javascript:alert(1)").success).toBe(false);
    expect(parse("not a link").success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("allows blanks and checks what's there", () => {
    expect(contactSchema.parse({ phone: "", email: "", website: "" })).toEqual({
      phone: null,
      email: null,
      website: null,
    });
    expect(contactSchema.safeParse({ phone: "call me", email: "", website: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ phone: "", email: "nope", website: "" }).success).toBe(false);
  });
});
