import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Caitano",
    role: "Pet 10 Caldas Novas",
    text: "Equipe responsável, prestativa, atenciosa e extremamente profissional. Trabalho impecável! Super indico!",
    stars: 5,
  },
  {
    name: "Raphael Rocha",
    role: "Canvas Contabilidade",
    text: "Como empreendedor minha dificuldade sempre foi gerenciar todas as atividades do escritório. A BLESS assumiu um papel importante para nós, uma área ESSENCIAL e que estávamos com dificuldade: MARKETING E VENDAS. Com seriedade e organização eles propõe ações que geram resultados imediatos para a empresa, sem dúvidas recomendo o trabalho deles.",
    stars: 5,
  },
  {
    name: "Jaqueline Pena Balduino",
    role: "Cliente",
    text: "Empresa de alto padrão, são super responsáveis e dão muita atenção aos clientes parceiros! Super recomendo",
    stars: 5,
  },
  {
    name: "Marco Tulio",
    role: "Cliente",
    text: "Uma empresa nova e que presa pelo atendimento ao cliente e transparência, fui muito bem atendido e recomendaria com toda certeza 👍🏼👍🏼",
    stars: 5,
  },
  {
    name: "Angela Krambeck",
    role: "Cliente",
    text: "Equipe maravilhosa e prestativa",
    stars: 5,
  },
  {
    name: "Gabriela Honorato",
    role: "Cliente",
    text: "Ótimos profissionais, com muitas qualificações.",
    stars: 5,
  },
  {
    name: "Raquel Lopes",
    role: "Cliente",
    text: "Vocês são os melhores! Obrigado pelo ótimo trabalho que vem fazendo. 💕",
    stars: 5,
  },
];

const impactNumbers = [
  { value: 80, suffix: "+", label: "Clientes Atendidos" },
  { value: 98, suffix: "%", label: "Satisfação dos Clientes" },
];

// Simple animated counter using requestAnimationFrame
const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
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
          const duration = 2000;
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

  return <span ref={counterRef}>{display}{suffix}</span>;
};

// ANIMATION STYLE: Infinite horizontal marquee + counter numbers
const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  // Duplicate testimonials for seamless marquee
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section id="depoimentos" className="py-20 md:py-28 section-light overflow-hidden" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            O que nossos <span className="text-gradient">clientes dizem</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Resultados reais de empresários que confiaram na Bless Marketing Estratégico
          </p>
        </motion.div>

        {/* Impact numbers with counter animation */}
        <div className="grid grid-cols-2 gap-6 mb-16 max-w-lg mx-auto">
          {impactNumbers.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="text-center p-6 rounded-2xl bg-muted cursor-default"
            >
              <div className="text-3xl md:text-4xl font-heading font-bold text-gradient">
                <Counter value={n.value} suffix={n.suffix} />
              </div>
              <div className="text-sm text-muted-foreground mt-1">{n.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Marquee / auto-scrolling testimonials */}
        <div className="relative">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -(testimonials.length * 380)] }}
            transition={{
              x: {
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {marqueeItems.map((t, i) => (
              <div
                key={i}
                className="card-elevated relative shrink-0 w-[350px]"
              >
                <Quote className="w-8 h-8 text-secondary/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic text-sm">"{t.text}"</p>
                <div>
                  <div className="font-heading font-bold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
