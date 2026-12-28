import { describe, expect, it } from "vitest";
import { containsPattern, parseSearch, searchHref } from "./search";

describe("parseSearch", () => {
  it("reads and trims filters", () => {
    expect(parseSearch({ q: " logo ", service: "Illustration", page: "2" })).toEqual({
      q: "logo",
      service: "Illustration",
      location: "",
      page: 2,
    });
  });

  it.each(["0", "-1", "1.5", "abc", "999999", undefined])("falls back to page 1 for %s", (page) => {
    expect(parseSearch({ page }).page).toBe(1);
  });

  it("ignores repeated filters", () => {
    expect(parseSearch({ q: ["a", "b"] }).q).toBe("");
  });
});

describe("searchHref", () => {
  it("leaves out empty filters and page 1", () => {
    expect(searchHref({ q: "", service: "Branding & logos", page: 1 })).toBe("/creatives?service=Branding+%26+logos");
    expect(searchHref({})).toBe("/creatives");
  });
});

describe("containsPattern", () => {
  it("escapes wildcards", () => {
    expect(containsPattern("50%_off*")).toBe("%50\\%\\_off %");
  });
});
