// lib/leads.ts
// Journalisation des demandes de devis (brief §1.7, §3) : "contenu dans des
// fichiers... loggés (fichier/console pour POC) pour préparer un futur
// back-office". Serveur uniquement (app/api/devis/route.ts).
//
// Le fichier est écrit dans os.tmpdir() plutôt que dans le projet : sur Vercel,
// le système de fichiers est en lecture seule sauf /tmp (éphémère, remis à zéro
// entre déploiements/instances). En local, os.tmpdir() reste stable le temps du
// dev. Pour un vrai historique persistant, brancher un CMS/DB en Phase 2 (brief
// §11) plutôt que de compter sur ce fichier.

import { appendFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { DemandeDevis } from "@/lib/validation";

const LEADS_FILE = join(tmpdir(), "damservices-leads.jsonl");

export async function logLead(data: DemandeDevis, meta: { emailSent: boolean }): Promise<void> {
  const entry = {
    receivedAt: new Date().toISOString(),
    ...data,
    emailSent: meta.emailSent,
  };

  console.log("[lead:devis]", JSON.stringify(entry));

  try {
    await appendFile(LEADS_FILE, JSON.stringify(entry) + "\n", "utf8");
  } catch {
    // Best-effort : l'absence de journal fichier ne doit jamais faire échouer
    // la requête, le console.log ci-dessus reste la trace de référence.
  }
}
