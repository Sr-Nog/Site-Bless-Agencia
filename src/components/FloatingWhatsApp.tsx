import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/15558166425?text=Olá, Bless Marketing Estratégico! Vim através do site.";

const FloatingWhatsApp = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-whatsapp rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 pulse-glow"
      aria-label="Abrir WhatsApp"
      style={{ boxShadow: "0 0 20px hsl(142,70%,45%,0.4)" }}
    >
      <MessageCircle className="w-7 h-7 text-primary-foreground" />
    </a>
  );
};

export default FloatingWhatsApp;
