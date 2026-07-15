"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactSchema, type ContactData } from "@/lib/validation";
import { buildContactMessage, whatsappLink } from "@/lib/whatsapp";

// Formulaire de contact court (brief §1.4, §6) : complément au bouton WhatsApp
// flottant, même logique popup-safe que DevisForm (voir CLAUDE.md).
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { nom: "", telephone: "", email: "", message: "" },
  });

  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const pendingWindow = useRef<Window | null>(null);

  function handleSubmitButtonClick() {
    pendingWindow.current = window.open("", "_blank");
  }

  async function onSubmit(data: ContactData) {
    const url = whatsappLink(buildContactMessage(data));
    setFallbackUrl(url);

    if (pendingWindow.current) {
      pendingWindow.current.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    toast.success("Message envoyé — poursuivez la conversation sur WhatsApp.");
    reset();
  }

  function onInvalid() {
    pendingWindow.current?.close();
    pendingWindow.current = null;
  }

  function onFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    return handleSubmit(onSubmit, onInvalid)(e);
  }

  return (
    <form onSubmit={onFormSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-nom">Nom complet *</Label>
          <Input id="c-nom" placeholder="Votre nom" {...register("nom")} />
          {errors.nom && <p className="text-xs text-destructive">{errors.nom.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="c-telephone">Téléphone</Label>
          <Input id="c-telephone" type="tel" placeholder="+225 07 00 00 00 00" {...register("telephone")} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-email">E-mail</Label>
        <Input id="c-email" type="email" placeholder="vous@exemple.com" {...register("email")} />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        {errors.telephone && (
          <p className="text-xs text-destructive">{errors.telephone.message}</p>
        )}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="c-message">Message *</Label>
        <Textarea id="c-message" rows={4} placeholder="Votre message…" {...register("message")} />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting} onClick={handleSubmitButtonClick}>
        {isSubmitting ? "Envoi en cours…" : "Envoyer"}
      </Button>
      {fallbackUrl && (
        <p className="text-sm text-muted-foreground">
          WhatsApp ne s&apos;est pas ouvert automatiquement ?{" "}
          <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
            Cliquez ici
          </a>
          .
        </p>
      )}
    </form>
  );
}
