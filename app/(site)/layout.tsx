import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import SmoothScroller from "@/app/components/SmoothScroller";
import RevealObserver from "@/app/components/RevealObserver";
import WhatsappFloat from "@/app/components/WhatsappFloat";
import CookieConsent from "@/app/components/CookieConsent";

// A moldura do site institucional: header, rodapé, rolagem suave, botão do
// WhatsApp e aviso de cookies. Fica num route group para que as landing pages
// de campanha (como /superlive) não carreguem nada disso: são páginas de uma
// ação só e precisam do menor JS possível.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SmoothScroller />
      <RevealObserver />
      <Header />
      {children}
      <Footer />
      <WhatsappFloat />
      <CookieConsent />
    </>
  );
}
