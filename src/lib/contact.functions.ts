import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

/** Stores one contact-form message. Public: anyone visiting the site may send one. */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    // A filled honeypot means a bot: accept quietly, store nothing.
    if (data.website) return { ok: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return { ok: false };
    }
    return { ok: true };
  });
