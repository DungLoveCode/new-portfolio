import { createHash } from "node:crypto";
import { Resend } from "resend";
import { z } from "zod";

const contact = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^[^\p{Cc}\u2028\u2029]+$/u),
  email: z.string().trim().max(254).pipe(z.email()),
  message: z
    .string()
    .trim()
    .min(1)
    .max(1200)
    .refine((value) => !value.includes("\0")),
  website: z.literal("").optional(),
  requestId: z.uuid().optional(),
});

const maxBytes = 12 * 1024;
const windowMs = 60_000;
const attempts: { sender: string; time: number }[] = [];

// Bound memory and sends per running server without keeping addresses.
function limited(email: string) {
  const time = Date.now();
  while (attempts.length && attempts[0].time <= time - windowMs)
    attempts.shift();
  const sender = createHash("sha256").update(email.toLowerCase()).digest("hex");
  if (
    attempts.length >= 20 ||
    attempts.filter((entry) => entry.sender === sender).length >= 3
  )
    return true;
  attempts.push({ sender, time });
  return false;
}

function failure(status: number, error: string) {
  return Response.json(
    { error },
    { status, headers: status === 429 ? { "Retry-After": "60" } : undefined },
  );
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  // The server URL can use an internal hostname behind Next.js or a proxy.
  const source = request.headers.get("sec-fetch-site");
  const host = request.headers.get("host");
  const expectedOrigin = `${new URL(request.url).protocol}//${host}`;
  if (
    (source && source !== "same-origin") ||
    (origin && origin !== expectedOrigin)
  ) {
    return failure(403, "Submit the form from the portfolio.");
  }
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return failure(415, "Expected a JSON message.");
  }
  if (Number(request.headers.get("content-length")) > maxBytes)
    return failure(413, "The message is too large.");

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return failure(400, "A message is required.");
    const bytes = new Uint8Array(maxBytes);
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > maxBytes) {
        await reader.cancel();
        return failure(413, "The message is too large.");
      }
      bytes.set(value, size);
      size += value.length;
    }
    body = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)),
    );
  } catch {
    return failure(400, "The message could not be read.");
  }

  const result = contact.safeParse(body);
  if (!result.success) {
    const fields = result.error.issues
      .map((issue) => issue.path[0])
      .filter((key) => key === "name" || key === "email" || key === "message");
    return Response.json(
      { error: "Check the message fields.", fields },
      { status: 422 },
    );
  }
  const { name, email, message, requestId } = result.data;
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!key || !to || !z.email().safeParse(to).success)
    return failure(503, "Email is temporarily unavailable.");
  if (limited(email))
    return failure(429, "Please wait a minute before trying again.");

  try {
    const resend = new Resend(key);
    const { data, error } = await resend.emails.send(
      {
        from: "Luong Tuan Dung <contact@luongtuandung.id.vn>",
        to: [to],
        replyTo: email,
        subject: "New portfolio message",
        text: `From: ${name}\nReply address: ${email}\n\n${message}`,
      },
      {
        signal: AbortSignal.timeout(8000),
        idempotencyKey: requestId && `portfolio/${requestId}`,
      },
    );
    if (!error && data?.id) return Response.json({ ok: true });
  } catch {
    // Keep provider details and submitted content out of client responses.
  }
  return failure(502, "Sending could not be confirmed. Please try again.");
}
