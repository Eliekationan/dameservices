"use client";

import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  demandeDevisSchema,
  type DemandeDevis,
  type DemandeDevisInput,
  typesEvenement,
  budgetOptions,
} from "@/lib/validation";
import { categories } from "@/content/services";
import { buildDevisMessage, whatsappLink } from "@/lib/whatsapp";

// Formulaire de devis (brief §1.4, §6) : validé côté client (Zod), la soumission
// ouvre WhatsApp pré-rempli et journalise la demande via /api/devis (envoi e-mail
// réel branché en Phase 3 — voir app/api/devis/route.ts).
export function DevisForm({ defaultValues }: { defaultValues?: Partial<DemandeDevis> }) {
  const form = useForm<DemandeDevisInput, unknown, DemandeDevis>({
    resolver: zodResolver(demandeDevisSchema),
    defaultValues: {
      nom: "",
      telephone: "",
      email: "",
      typeEvenement: "",
      date: "",
      lieu: "",
      budget: "",
      services: [],
      message: "",
      ...defaultValues,
    },
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  // La validation Zod est asynchrone : au moment où `onSubmit` s'exécute, on est
  // déjà hors de la pile d'appel synchrone du clic, donc `window.open` y serait
  // bloqué comme pop-up par la plupart des navigateurs. On ouvre un onglet vide
  // dès le clic (encore dans le geste utilisateur) et on le redirige une fois le
  // message construit.
  const pendingWindow = useRef<Window | null>(null);

  function handleSubmitButtonClick() {
    pendingWindow.current = window.open("", "_blank");
  }

  async function onSubmit(data: DemandeDevis) {
    const url = whatsappLink(buildDevisMessage(data));
    setFallbackUrl(url);

    if (pendingWindow.current) {
      pendingWindow.current.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    try {
      await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      // Le canal WhatsApp reste prioritaire même si l'API e-mail est indisponible.
    }

    toast.success("Demande envoyée — poursuivez la conversation sur WhatsApp.");
    reset();
  }

  function onInvalid() {
    pendingWindow.current?.close();
    pendingWindow.current = null;
  }

  // `handleSubmit(...)` doit être appelé depuis un vrai gestionnaire d'événement,
  // pas pendant le rendu : sinon la règle react-hooks/refs du React Compiler
  // refuse que `onSubmit`/`onInvalid` (qui lisent `pendingWindow.current`) soient
  // passés en argument à un appel évalué au rendu.
  function onFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    return handleSubmit(onSubmit, onInvalid)(e);
  }

  return (
    <form onSubmit={onFormSubmit} className="space-y-10" noValidate>
      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-semibold text-foreground">
          Vos coordonnées
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="nom">Nom complet *</Label>
            <Input id="nom" placeholder="Votre nom" {...register("nom")} />
            {errors.nom && <p className="text-xs text-destructive">{errors.nom.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="telephone">Téléphone *</Label>
            <Input
              id="telephone"
              type="tel"
              placeholder="+225 07 00 00 00 00"
              {...register("telephone")}
            />
            {errors.telephone && (
              <p className="text-xs text-destructive">{errors.telephone.message}</p>
            )}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="email">E-mail (optionnel)</Label>
            <Input id="email" type="email" placeholder="vous@exemple.com" {...register("email")} />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-semibold text-foreground">
          Votre événement
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="typeEvenement">Type d&apos;événement *</Label>
            <Controller
              control={control}
              name="typeEvenement"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="typeEvenement" className="w-full">
                    <SelectValue placeholder="Choisir un type" />
                  </SelectTrigger>
                  <SelectContent>
                    {typesEvenement.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.typeEvenement && (
              <p className="text-xs text-destructive">{errors.typeEvenement.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="date">Date souhaitée</Label>
            <Input id="date" type="date" {...register("date")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lieu">Lieu / ville</Label>
            <Input id="lieu" placeholder="Abidjan, Cocody…" {...register("lieu")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="nbInvites">Nombre d&apos;invités</Label>
            <Input id="nbInvites" type="number" min={1} placeholder="150" {...register("nbInvites")} />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-heading text-lg font-semibold text-foreground">
          Budget & services
        </legend>
        <div className="space-y-1.5">
          <Label htmlFor="budget">Budget approximatif</Label>
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="budget" className="w-full">
                  <SelectValue placeholder="Choisir une fourchette" />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Services souhaités *</Label>
          <Controller
            control={control}
            name="services"
            render={({ field }) => (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {categories.map((cat) => {
                  const checked = field.value?.includes(cat.label) ?? false;
                  return (
                    <label
                      key={cat.slug}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-input px-3 py-2.5 text-sm has-data-checked:border-primary has-data-checked:bg-accent"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(isChecked) => {
                          const current = field.value ?? [];
                          field.onChange(
                            isChecked
                              ? [...current, cat.label]
                              : current.filter((v) => v !== cat.label)
                          );
                        }}
                      />
                      {cat.label}
                    </label>
                  );
                })}
              </div>
            )}
          />
          {errors.services && (
            <p className="text-xs text-destructive">{errors.services.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="message">Message (optionnel)</Label>
          <Textarea
            id="message"
            rows={4}
            placeholder="Parlez-nous de votre projet…"
            {...register("message")}
          />
        </div>
      </fieldset>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          onClick={handleSubmitButtonClick}
          className="text-base"
        >
          {isSubmitting ? "Envoi en cours…" : "Envoyer via WhatsApp"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Votre demande ouvre WhatsApp avec un message pré-rempli — vous n&apos;avez plus qu&apos;à
          l&apos;envoyer.
        </p>
      </div>

      {fallbackUrl && (
        <p className="text-sm text-muted-foreground">
          WhatsApp ne s&apos;est pas ouvert automatiquement ?{" "}
          <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Cliquez ici pour continuer sur WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
