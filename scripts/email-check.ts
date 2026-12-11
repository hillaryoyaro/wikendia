import "dotenv/config";
import { Resend } from "resend";

async function main() {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: ["you@your-resend-account-email.com"],
    subject: "Resend test",
    text: "If you can read this, Resend works.",
  });
  console.log({ data, error });
}

main();