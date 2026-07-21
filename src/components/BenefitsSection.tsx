import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Share2,
  Target,
  Layout,
  Database,
  Video,
  GraduationCap,
} from "lucide-react";

const benefits = [
  {
    icon: Share2,
    title: "Estratégias para Redes Sociais",
    description: "Planejamento e gestão completa das suas redes sociais com conteúdo estratégico que engaja e converte.",
  },
  {
    icon: Target,
    title: "Anúncios On-line",
    description: "Campanhas de tráfego pago no Google Ads e Facebook Ads com foco em ROI e conversão de leads qualificados.",
  },
  {
    icon: Layout,
    title: "Landing Pages",
    description: "Páginas de alta conversão otimizadas para captar leads e transformar visitantes em clientes.",
  },
  {
    icon: Database,
    title: "CRM Personalizado",
    description: "Implementação e configuração do Kommo CRM para centralizar conversas de WhatsApp, Instagram e redes sociais em uma única caixa de entrada, automatizar follow-ups com bots inteligentes e organizar seu funil de vendas.",
  },
  {
    icon: Video,
    title: "Produção Audiovisual",
    description: "Vídeos profissionais, fotos e reels que elevam a percepção da sua marca no mercado.",
  },
  {
    icon: GraduationCap,
    title: "Treinamentos",
    description: "Capacitação em vendas e atendimento para que seu time extraia o máximo do digital.",
  },
];

// ANIMATION STYLE: 3D Flip cards
const BenefitsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="beneficios" className="py-20 md:py-28 section-accent" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, rotateX: 20 }}
          animate={inView ? { opacity: 1, rotateX: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
          style={{ perspective: "800px" }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Como vamos <span className="text-gradient">impulsionar</span> seu negócio
          </h2>
          <p className="text-primary-foreground/60 max-w-2xl mx-auto text-lg">
            Uma assessoria 360° que cuida de cada detalhe do seu marketing digital
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{
                opacity: 0,
                rotateY: i % 2 === 0 ? -90 : 90,
                scale: 0.7,
              }}
              animate={inView ? {
                opacity: 1,
                rotateY: 0,
                scale: 1,
              } : {}}
              transition={{
                duration: 0.8,
                delay: 0.15 * i,
                ease: "easeOut",
              }}
              onHoverStart={() => setHoveredCard(i)}
              onHoverEnd={() => setHoveredCard(null)}
              className="glass-card group hover:border-secondary/40 transition-colors duration-300 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                animate={hoveredCard === i ? {
                  rotateY: [0, 5, -5, 0],
                  scale: 1.03,
                } : { rotateY: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors"
                  animate={hoveredCard === i ? { rotateZ: 360 } : { rotateZ: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <b.icon className="w-6 h-6 text-secondary" />
                </motion.div>
                <h3 className="text-lg font-heading font-bold text-primary-foreground mb-2">{b.title}</h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">{b.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
