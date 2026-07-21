import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Gift, ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/15558166425?text=Olá! Quero aproveitar a oferta especial que vi no site.";

// ANIMATION STYLE: Dramatic zoom from far away + camera shake
const UrgencySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" ref={ref}>
      <motion.div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, hsl(262,100%,66%) 0%, hsl(280,100%,40%) 50%, hsl(0,0%,0%) 100%)" }}
        initial={{ scale: 1.5 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-foreground/5"
          style={{ width: 200 + i * 200, height: 200 + i * 200 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: [0, 1, 1.1, 1], opacity: [0, 0.3, 0.1, 0.05] } : {}}
          transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: "easeOut" }}
        />
      ))}

      <div className="container relative z-10">
        <motion.div
          initial={{ scale: 2.5, opacity: 0, filter: "blur(15px)" }}
          animate={inView ? { scale: 1, opacity: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-5 py-2 mb-8"
          >
            <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Clock className="w-4 h-4 text-primary-foreground" />
            </motion.div>
            <span className="text-primary-foreground font-medium text-sm">Oferta por Tempo Limitado</span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-6"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={inView ? { opacity: 1, letterSpacing: "0em" } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          >
            Garanta seu diagnóstico <br className="hidden md:block" />
            de marketing{" "}
            <motion.span
              className="underline decoration-primary-foreground/30 underline-offset-4"
              animate={inView ? {
                textDecorationColor: ["hsl(0 0% 100% / 0.1)", "hsl(0 0% 100% / 0.6)", "hsl(0 0% 100% / 0.3)"],
              } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              gratuito
            </motion.span>
          </motion.h2>

          <motion.p
            className="text-primary-foreground/70 text-lg mb-4 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35 }}
          >
            Vagas limitadas! Solicite agora uma análise completa do seu negócio e descubra como podemos impulsionar seus resultados.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-3 mb-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.45, type: "spring" as const, stiffness: 150 }}
          >
            <Gift className="w-5 h-5 text-primary-foreground" />
            <span className="text-primary-foreground font-medium">
              Bônus: Consultoria estratégica + análise de concorrência
            </span>
          </motion.div>

          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-heading font-bold px-10 py-5 rounded-lg text-lg pulse-glow"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0, x: [0, -3, 3, -3, 3, 0] } : {}}
            transition={{
              opacity: { delay: 0.55 },
              y: { delay: 0.55 },
              x: { delay: 0.9, duration: 0.4 },
            }}
            whileHover={{ scale: 1.08, boxShadow: "0 0 50px hsl(0 0% 100% / 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Quero Minha Vaga <ArrowRight size={20} />
          </motion.a>

          <motion.p
            className="text-primary-foreground/40 text-sm mt-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
          >
            Sem compromisso. Sem custos escondidos.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default UrgencySection;
