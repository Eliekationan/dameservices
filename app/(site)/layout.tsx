import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";

// Chrome global présent sur toutes les pages vitrine (brief §6) : Header sticky,
// Footer, bouton WhatsApp flottant. Les routes /api ne passent pas par ce layout.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <Toaster position="top-center" />
    </>
  );
}
