import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Share2, Target, Video, Layout, Globe, Database, GraduationCap } from "lucide-react";

const WHATSAPP_BASE = "https://wa.me/15558166425?text=";

const services = [
  {
    icon: Share2,
    title: "Social Media",
    description: "Gestão completa de redes sociais com conteúdo estratégico, calendário editorial e análise de métricas.",
    msg: "Olá! Gostaria de saber mais sobre o serviço de Social Media.",
  },
  {
    icon: Target,
    title: "Tráfego Pago",
    description: "Campanhas otimizadas no Google Ads, Facebook e Instagram Ads para gerar leads qualificados.",
    msg: "Olá! Gostaria de saber mais sobre Tráfego Pago.",
  },
  {
    icon: Database,
    title: "Kommo CRM",
    description: "Centralize WhatsApp, Instagram e todos os canais em uma caixa de entrada unificada. Automatize vendas com bots, funis personalizados e IA integrada.",
    msg: "Olá! Gostaria de saber mais sobre a implementação do Kommo CRM.",
  },
  {
    icon: Video,
    title: "Produção Audiovisual",
    description: "Vídeos, fotos profissionais e reels para elevar a imagem da sua marca nas plataformas digitais.",
    msg: "Olá! Gostaria de saber mais sobre Produção Audiovisual.",
  },
  {
    icon: Layout,
    title: "Landing Pages",
    description: "Páginas de alta conversão, responsivas e otimizadas para capturar leads e vender mais.",
    msg: "Olá! Gostaria de saber mais sobre Landing Pages.",
  },
  {
    icon: Globe,
    title: "Site Institucional",
    description: "Sites modernos e profissionais que transmitem credibilidade e fortalecem sua presença digital.",
    msg: "Olá! Gostaria de saber mais sobre Sites Institucionais.",
  },
  {
    icon: GraduationCap,
    title: "Treinamento Comercial",
    description: "Capacitação do seu time de vendas e atendimento ao público com técnicas estratégicas para aumentar conversões e fidelizar clientes.",
    msg: "Olá! Gostaria de saber mais sobre o Treinamento Comercial.",
  },
];

const directions = [
  { x: -100, y: -50 },
  { x: 0, y: -100 },
  { x: 100, y: -50 },
  { x: -100, y: 50 },
  { x: 0, y: 100 },
  { x: 100, y: 50 },
  { x: -100, y: -50 },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicos" className="py-20 md:py-28 section-accent" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, type: "spring" as const, stiffness: 120 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Nossos <span className="text-gradient">Serviços</span>
          </h2>
          <p className="text-primary-foreground/60 max-w-2xl mx-auto text-lg">
            Soluções completas para posicionar sua marca e aumentar seu faturamento
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{
                opacity: 0,
                x: directions[i].x,
                y: directions[i].y,
                scale: 0.3,
                rotate: (i % 2 === 0 ? -15 : 15),
              }}
              animate={inView ? {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0,
              } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                type: "spring" as const,
                stiffness: 80,
                damping: 12,
              }}
              whileHover={{
                y: -10,
                scale: 1.04,
                transition: { type: "spring" as const, stiffness: 300 },
              }}
              className={`glass-card flex flex-col group hover:border-secondary/40 transition-colors duration-300 ${
                i === services.length - 1 ? "sm:col-start-auto lg:col-start-2" : ""
              }`}
            >
              <motion.div
                className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-5 group-hover:bg-secondary/30 transition-colors"
                whileHover={{
                  scale: [1, 1.3, 0.9, 1.1, 1],
                  rotate: [0, 10, -10, 5, 0],
                }}
                transition={{ duration: 0.5 }}
              >
                <s.icon className="w-7 h-7 text-secondary" />
              </motion.div>
              <h3 className="text-xl font-heading font-bold text-primary-foreground mb-3">{s.title}</h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6 flex-1">{s.description}</p>
              <motion.a
                href={`${WHATSAPP_BASE}${encodeURIComponent(s.msg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-accent !py-2.5 text-sm text-center !border-secondary/50 !text-secondary hover:!bg-secondary hover:!text-primary-foreground"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                Saiba Mais
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
