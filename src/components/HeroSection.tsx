import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle, Award, Users, TrendingUp } from "lucide-react";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const WHATSAPP_URL = "https://wa.me/15558166425?text=Olá, Bless Marketing Estratégico! Vim através do site e gostaria de solicitar uma proposta.";

const stats = [
  { icon: Award, value: "+3", label: "Anos de Experiência" },
  { icon: Users, value: "+80", label: "Clientes Atendidos" },
  { icon: TrendingUp, value: "360°", label: "Assessoria Completa" },
];

// Split text into words for staggered reveal
const titleLine1 = "Soluções em Marketing e Tecnologia";
const titleLine2 = "para o seu negócio";

const wordVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -40, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      delay: 0.3 + i * 0.06,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number],
    },
  }),
};

const HeroSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.8, 0.95]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" ref={sectionRef}>
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img src={heroBg} alt="Marketing digital e tecnologia" className="w-full h-full object-cover scale-110" loading="eager" />
      </motion.div>
      <motion.div className="absolute inset-0 bg-primary" style={{ opacity: overlayOpacity }} />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, hsl(0,0%,0%,0.9) 0%, hsl(262,100%,66%,0.2) 100%)" }}
      />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-secondary/30 rounded-full"
          style={{
            top: `${20 + i * 15}%`,
            left: `${60 + i * 8}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div className="container relative z-10 pt-28 pb-16" style={{ y: contentY }}>
        <div className="max-w-3xl">
          {/* Badge with entrance */}
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-secondary text-sm font-medium">Marketing Estratégico & Tecnologia</span>
          </motion.div>

          {/* Word-by-word text reveal */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6" style={{ perspective: "600px" }}>
            {titleLine1.split(" ").map((word, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            ))}{" "}
            <br className="hidden md:block" />
            {titleLine2.split(" ").map((word, i) => (
              <motion.span
                key={`l2-${i}`}
                custom={i + titleLine1.split(" ").length}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block mr-[0.3em] text-gradient"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Paragraph with clip reveal */}
          <motion.p
            initial={{ opacity: 0, y: 30, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl leading-relaxed"
          >
            Estratégia e inovação para fazer você faturar mais através do digital. 
            Assessoria completa 360° para posicionar sua marca e converter leads em clientes.
          </motion.p>

          {/* Buttons stagger */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: [0.215, 0.61, 0.355, 1] }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <motion.a
              href="#contato"
              className="btn-accent flex items-center justify-center gap-2 text-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px hsl(262,100%,66%/0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              Solicitar Proposta <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex items-center justify-center gap-2 text-lg"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(142,70%,45%/0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={20} /> WhatsApp
            </motion.a>
          </motion.div>

          {/* Stats with counter-like stagger */}
          <div className="grid grid-cols-3 gap-6 max-w-lg">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 1.3 + i * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                >
                  <stat.icon className="w-6 h-6 text-secondary mx-auto mb-2" />
                </motion.div>
                <div className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-xs md:text-sm text-primary-foreground/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-3 bg-secondary rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
