import { NextResponse } from "next/server";
import { demandeDevisSchema } from "@/lib/validation";
import { sendDevisEmail } from "@/lib/email";
import { logLead } from "@/lib/leads";

// Réception du formulaire de devis (brief §1.4, §3). Le deep-link WhatsApp
// pré-rempli (canal prioritaire) est géré côté client dans DevisForm — cette
// route est le canal e-mail complémentaire : validation Zod, envoi via Resend
// si configurée, et journalisation systématique du lead (voir lib/leads.ts).
export async function POST(request: Request) {
  const body = await request.json();
  const parsed = demandeDevisSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const emailResult = await sendDevisEmail(parsed.data);
  await logLead(parsed.data, { emailSent: emailResult.sent });

  return NextResponse.json({
    ok: true,
    emailSent: emailResult.sent,
    emailError: emailResult.sent ? undefined : emailResult.error,
  });
}
