import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

// Le fichier logo (docs/logo.jpg) est un lockup vertical (icône + texte empilés) :
// à taille de header, le texte intégré à l'image devient illisible. On réutilise
// donc uniquement l'icône (dégradé "pinceau" + tag DS) et on recompose le
// wordmark en HTML pour qu'il reste net à toute taille.
export function Logo({
  variant = "dark",
  priority = false,
  className,
}: {
  variant?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 shrink-0", className)}
      aria-label={`${site.nom} — Accueil`}
    >
      <Image
        src="/images/site/logo-mark.png"
        alt=""
        // Dimensions proches de la taille d'affichage réelle (max 40px, voir
        // classes ci-dessous) : sans `sizes`, next/image choisit le srcset
        // selon width/height, pas la taille CSS finale — un 512x512 aurait fait
        // télécharger une image bien plus lourde qu'un logo de header n'en a besoin.
        width={40}
        height={40}
        priority={priority}
        className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
      />
      <span
        className={cn(
          "font-heading text-lg sm:text-xl font-semibold tracking-tight",
          variant === "light" ? "text-white" : "text-foreground"
        )}
      >
        <span className={variant === "light" ? "text-secondary" : "text-primary"}>DAM</span>{" "}
        SERVICES
      </span>
    </Link>
  );
}
