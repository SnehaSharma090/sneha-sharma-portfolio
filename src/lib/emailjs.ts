import type { ContactInput } from "./contact.schema";

/**
 * EmailJS settings for the contact form. These three values are public by design
 * (EmailJS sends from the visitor's browser), so they are safe to keep in code.
 * Replace them here if the EmailJS account, service or template changes.
 */
export const emailjsConfig = {
  publicKey: "FdWktvMj50LKluQZd",
  serviceId: "service_bzynzpd",
  templateId: "template_nwmqk0f",
};

/**
 * Values handed to the EmailJS template. Several common variable names are filled
 * so the template works whichever of them it uses ({{name}} or {{from_name}}, etc.).
 */
export function buildTemplateParams(input: ContactInput, now: Date = new Date()) {
  return {
    name: input.name,
    from_name: input.name,
    email: input.email,
    from_email: input.email,
    reply_to: input.email,
    subject: input.subject,
    title: input.subject,
    message: input.message,
    time: now.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
  };
}

/** Sends the message to Sneha's inbox through EmailJS. Runs in the browser only. */
export async function sendContactEmail(input: ContactInput): Promise<void> {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: emailjsConfig.serviceId,
      template_id: emailjsConfig.templateId,
      user_id: emailjsConfig.publicKey,
      template_params: buildTemplateParams(input),
    }),
  });
  if (!response.ok) {
    const body = await response.text();
    console.error(`EmailJS request failed [${response.status}]: ${body}`);
    throw new Error(`EmailJS request failed [${response.status}]: ${body}`);
  }
}
