import { MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

// Bouton flottant présent sur toutes les pages (brief §0, §1.4) — canal de
// conversion prioritaire en Côte d'Ivoire. Vert WhatsApp conservé indépendamment
// de la charte pour la reconnaissance immédiate.
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp py-3 pl-3 pr-3 text-white shadow-lg shadow-black/20 transition-all hover:pr-4 sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-ping motion-safe:opacity-40" />
      <MessageCircle className="relative size-6 shrink-0" fill="currentColor" strokeWidth={0} />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-200 group-hover:max-w-[8rem] group-hover:pl-0.5">
        WhatsApp
      </span>
    </a>
  );
}
