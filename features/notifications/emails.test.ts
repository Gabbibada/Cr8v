import { describe, expect, it } from "vitest";
import { buildEmail } from "./emails";

const site = "https://cr8v.example";

describe("buildEmail", () => {
  it("links to the right page on the right site", () => {
    expect(buildEmail({ type: "approved" }, site).text).toContain("https://cr8v.example/dashboard");
    expect(buildEmail({ type: "changes", note: "Add a photo" }, site).html).toContain(
      "https://cr8v.example/onboarding",
    );
    expect(buildEmail({ type: "submitted", name: "Cara" }, site).text).toContain("https://cr8v.example/admin");
  });

  it("includes the note in both versions", () => {
    const { html, text } = buildEmail({ type: "changes", note: "Say more about your work" }, site);
    expect(html).toContain("Say more about your work");
    expect(text).toContain("Say more about your work");
  });

  it("treats names as text, not HTML, and keeps them out of the subject", () => {
    const { html, subject } = buildEmail({ type: "submitted", name: `<a href="https://evil.example">Win</a>` }, site);
    expect(html).not.toContain('<a href="https://evil.example"');
    expect(html).toContain("&lt;a href=&quot;https://evil.example&quot;&gt;Win&lt;/a&gt;");
    expect(subject).not.toContain("Win");
  });
});
