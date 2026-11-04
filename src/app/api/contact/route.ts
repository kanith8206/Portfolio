import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

/**
 * POST /api/contact
 *
 * Validates the contact form and stores the message in the database.
 * NOTE: Direct email delivery is intentionally NOT faked — until an email
 * service is configured, messages are persisted here (and surfaced to the
 * site owner honestly as "received and saved").
 */

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(120, "Email is too long.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject (at least 3 characters).")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Your message is a little short — at least 10 characters, please.")
    .max(2000, "Please keep the message under 2000 characters."),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message ?? "Please check your inputs and try again.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  try {
    const saved = await db.contactMessage.create({
      data: parsed.data,
      select: { id: true, createdAt: true },
    });
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("[api/contact] failed to store message:", error);
    return NextResponse.json(
      { ok: false, error: "The message could not be stored right now." },
      { status: 500 }
    );
  }
}
