import { describe, expect, it } from "vitest";
import { parseUserSearch, userSearchHref } from "./search";

describe("parseUserSearch", () => {
  it("reads the filters", () => {
    expect(parseUserSearch({ q: " cara ", show: "pending", page: "2" })).toEqual({
      q: "cara",
      show: "pending",
      page: 2,
    });
  });

  it("ignores anything odd", () => {
    expect(parseUserSearch({ q: ["a", "b"], show: "admins", page: "-1" })).toEqual({ q: "", show: "", page: 1 });
  });
});

describe("userSearchHref", () => {
  it("leaves out empty filters", () => {
    expect(userSearchHref({ q: "", show: "", page: 1 })).toBe("/admin/users");
    expect(userSearchHref({ q: "a b", show: "clients", page: 3 })).toBe("/admin/users?q=a+b&show=clients&page=3");
  });
});
