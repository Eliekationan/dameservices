import { Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { testimonials } from "@/content/testimonials";

function initials(nom: string) {
  return nom
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// Preuve sociale (brief §1.5) : photo + nom + type d'événement + témoignage.
export function Testimonials() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t) => (
        <figure
          key={t.nom}
          className="flex flex-col rounded-2xl border border-border bg-card p-6"
        >
          <Quote className="size-6 text-secondary" fill="currentColor" strokeWidth={0} />
          <blockquote className="mt-3 flex-1 text-sm italic text-foreground/90">
            « {t.texte} »
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <Avatar size="lg">
              {t.photo && <AvatarImage src={t.photo} alt={t.nom} />}
              <AvatarFallback>{initials(t.nom)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">{t.nom}</p>
              <p className="text-xs text-muted-foreground">{t.evenement}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
