import { describe, expect, it } from "vitest";
import { contactFormSchema } from "@/lib/validation";
import { buildMailtoUrl } from "@/lib/utils";

describe("contactFormSchema", () => {
  it("accepts a valid contact submission", () => {
    const result = contactFormSchema.safeParse({
      name: "Aarav Verma",
      email: "aarav@example.com",
      subject: "Full-Stack Role",
      message: "We would love to discuss an engineering role on our platform team.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short message", () => {
    const result = contactFormSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("subject");
      expect(fields).toContain("message");
    }
  });
});

describe("buildMailtoUrl", () => {
  it("builds a properly encoded mailto link", () => {
    const url = buildMailtoUrl({
      to: "shivakasaudhan817@gmail.com",
      subject: "Hello Shiva",
      body: "Testing mailto fallback",
    });

    expect(url).toContain("mailto:shivakasaudhan817@gmail.com?");
    expect(url).toContain("subject=Hello+Shiva");
    expect(url).toContain("body=Testing+mailto+fallback");
  });
});
