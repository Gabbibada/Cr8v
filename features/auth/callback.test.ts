import { describe, expect, it } from "vitest";
import { failedCallbackPath } from "./callback";

const path = (query: string) => failedCallbackPath(new URLSearchParams(query));

describe("failedCallbackPath", () => {
  it("treats an email link opened in another browser as confirmed", () => {
    expect(path("flow=email&code=abc")).toBe("/sign-in?notice=confirmed");
  });

  it("reports an expired or used email link", () => {
    expect(path("flow=email&error=access_denied&error_code=otp_expired")).toBe("/sign-in?error=expired");
  });

  it("never claims an email is confirmed for other sign-in links", () => {
    expect(path("code=abc")).toBe("/sign-in?error=link");
  });

  it("keeps a safe next path and drops an unsafe one", () => {
    expect(path("flow=email&code=abc&next=/jobs/1")).toBe("/sign-in?notice=confirmed&next=%2Fjobs%2F1");
    expect(path("flow=email&code=abc&next=//evil.example")).toBe("/sign-in?notice=confirmed");
  });
});
