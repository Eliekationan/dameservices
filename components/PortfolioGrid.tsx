"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Realisation } from "@/content/realisations";
import { cn } from "@/lib/utils";

const ALL = "Tous";

// Galerie filtrable par type d'événement (brief §1.3). Passer `filterable={false}`
// pour un simple grid sans pilules (ex. sélection "phares" sur l'accueil).
export function PortfolioGrid({
  realisations,
  filterable = true,
}: {
  realisations: Realisation[];
  filterable?: boolean;
}) {
  const types = useMemo(
    () => [ALL, ...Array.from(new Set(realisations.map((r) => r.type)))],
    [realisations]
  );
  const [active, setActive] = useState<string>(ALL);

  const filtered =
    filterable && active !== ALL ? realisations.filter((r) => r.type === active) : realisations;

  return (
    <div>
      {filterable && types.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {types.map((type) => (
            <Button
              key={type}
              size="sm"
              variant={active === type ? "default" : "outline"}
              onClick={() => setActive(type)}
              className="rounded-full"
            >
              {type}
            </Button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => (
          <Link
            key={r.slug}
            href={`/realisations/${r.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-muted"
          >
            <Image
              src={r.couverture}
              alt={r.titre}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">
                {r.type}
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold">{r.titre}</h3>
              {r.lieu && <p className="text-xs text-white/75">{r.lieu}</p>}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={cn("py-12 text-center text-sm text-muted-foreground")}>
          Aucune réalisation pour ce filtre.
        </p>
      )}
    </div>
  );
}
