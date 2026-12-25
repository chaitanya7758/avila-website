import nodemailer from "nodemailer";
import { checkEnquiry, enquiryText } from "@/lib/enquiry";
import { contact } from "@/lib/site";

// Emails an enquiry to Avila. Needs SMTP_HOST, SMTP_USER and SMTP_PASS (see README).
// Until they are set it answers 503, and the form shows the visitor how to reach Avila directly.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request." }, { status: 400 });
  const input = body as Record<string, unknown>;

  // Hidden field that only bots fill in. Answer as if it worked.
  if (input.website) return Response.json({ ok: true });

  const checked = checkEnquiry(input);
  if (!checked.ok) return Response.json({ error: checked.error }, { status: 400 });

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Enquiry not sent: SMTP_HOST, SMTP_USER or SMTP_PASS is missing.");
    return Response.json({ error: "Enquiries are not set up yet." }, { status: 503 });
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transport.sendMail({
      from: { name: "Avila website", address: process.env.ENQUIRY_FROM || SMTP_USER },
      to: process.env.ENQUIRY_TO || contact.email,
      subject: `Website enquiry: ${checked.enquiry.destination} (${checked.enquiry.name})`,
      text: enquiryText(checked.enquiry),
    });
  } catch (err) {
    console.error("Enquiry not sent:", err instanceof Error ? err.message : err);
    return Response.json({ error: "The enquiry could not be sent." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
