import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, ShieldCheck, Handshake, Heart, BarChart3, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/15558166425?text=Olá, Bless Marketing Estratégico! Gostaria de falar com a equipe.";

const differentials = [
  { icon: Users, text: "Time de especialistas ao seu dispor" },
  { icon: BarChart3, text: "Mais de 80 clientes atendidos com resultados reais" },
  { icon: ShieldCheck, text: "Parceira certificada: KommoCRM, Google Ads, Meta Ads" },
  { icon: Heart, text: "Atendimento humanizado e personalizado" },
  { icon: Handshake, text: "Tudo que produzimos é propriedade da sua empresa" },
  { icon: MapPin, text: "Sede física em Caldas Novas - GO" },
];

// Simple animated counter using requestAnimationFrame
const AnimatedCounter = ({ value }: { value: number }) => {
  const [display, setDisplay] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1800;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={counterRef}>{display}</span>;
};

// ANIMATION STYLE: Typewriter reveal + animated counters + draw lines
const DifferentialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="diferenciais" className="py-20 md:py-28" style={{ background: "hsl(262, 20%, 97%)" }} ref={ref}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h2
              className="text-3xl md:text-4xl font-heading font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Por que escolher{" "}
              <span className="text-gradient">Bless Marketing Estratégico?</span>
            </motion.h2>

            <motion.div
              className="flex gap-8 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="text-center">
                <div className="text-4xl font-heading font-bold text-gradient">
                  +<AnimatedCounter value={80} />
                </div>
                <div className="text-xs text-muted-foreground mt-1">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-heading font-bold text-gradient">
                  <AnimatedCounter value={3} />+
                </div>
                <div className="text-xs text-muted-foreground mt-1">Anos</div>
              </div>
            </motion.div>

            <motion.p
              className="text-muted-foreground text-lg mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Nascemos com o propósito de implementar um marketing estratégico personalizado para cada tipo de negócio. 
              Nossa missão é entregar qualidade e resultados reais com honestidade e transparência.
            </motion.p>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" as const, stiffness: 200 }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(262,100%,66%/0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={20} /> Fale com Nossa Equipe
            </motion.a>
          </div>

          <div className="space-y-3">
            {differentials.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={inView ? { opacity: 1, scaleX: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.15 + i * 0.08,
                  ease: "easeOut",
                }}
                style={{ transformOrigin: "left" }}
                whileHover={{
                  x: 10,
                  backgroundColor: "hsl(0 0% 96%)",
                  transition: { duration: 0.2 },
                }}
                className="flex items-center gap-4 p-4 rounded-xl transition-colors group cursor-pointer border-b border-border/50"
              >
                <motion.div
                  className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors"
                  initial={{ rotate: -180, scale: 0 }}
                  animate={inView ? { rotate: 0, scale: 1 } : {}}
                  transition={{ delay: 0.25 + i * 0.08, type: "spring" as const, stiffness: 150 }}
                >
                  <d.icon className="w-5 h-5 text-secondary" />
                </motion.div>
                <span className="font-medium">{d.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
