import { describe, expect, it } from "vitest";

import { buildTemplateParams } from "@/lib/emailjs";

describe("contact email contents", () => {
  it("carries the visitor's name, email, subject and message, with replies going to the visitor", () => {
    const params = buildTemplateParams({
      name: "Asha Rao",
      email: "asha@example.com",
      subject: "Internship opportunity",
      message: "We would love to talk about an ML internship.",
    });
    expect(params.name).toBe("Asha Rao");
    expect(params.from_name).toBe("Asha Rao");
    expect(params.email).toBe("asha@example.com");
    expect(params.reply_to).toBe("asha@example.com");
    expect(params.subject).toBe("Internship opportunity");
    expect(params.message).toBe("We would love to talk about an ML internship.");
  });
});
