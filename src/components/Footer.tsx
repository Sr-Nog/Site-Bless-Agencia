import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import logoBlessWhite from "@/assets/logo-bless-white.png";
import logoBlessxWhite from "@/assets/logo-blessx-white.png";

// ANIMATION STYLE: Line-by-line reveal with horizontal wipe
const Footer = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <footer className="section-dark py-12" ref={ref}>
      <div className="container">
        {/* Horizontal line sweeps across before content appears */}
        <motion.div
          className="h-[1px] bg-gradient-to-r from-transparent via-secondary/50 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8 }}
        />

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img src={logoBlessWhite} alt="Bless Marketing Estratégico" className="h-9 w-auto object-contain" />
              <span className="text-primary-foreground/20 text-lg">|</span>
              <img src={logoBlessxWhite} alt="BlessX Tecnologia & Inovação" className="h-9 w-auto object-contain" />
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              Marketing Estratégico & Tecnologia. Impulsionando negócios através do digital com estratégia, inovação e resultados reais.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <h4 className="font-heading font-bold text-primary-foreground mb-3">Links Rápidos</h4>
            <nav className="flex flex-col gap-2">
              {["Início", "Soluções", "Serviços", "Diferenciais", "Depoimentos", "Contato"].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item === "Início" ? "hero" : item === "Soluções" ? "beneficios" : item.toLowerCase()}`}
                  className="text-primary-foreground/50 hover:text-secondary text-sm transition-colors w-fit"
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.04 }}
                  whileHover={{ x: 6, color: "hsl(262 100% 66%)" }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <h4 className="font-heading font-bold text-primary-foreground mb-3">Contato</h4>
            <div className="space-y-3">
              <motion.a
                href="mailto:heloysa@blessmkt.com"
                className="flex items-center gap-2 text-primary-foreground/50 hover:text-secondary text-sm transition-colors"
                whileHover={{ x: 6 }}
              >
                <Mail size={14} /> heloysa@blessmkt.com
              </motion.a>
              <motion.a
                href="https://wa.me/15558166425"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/50 hover:text-secondary text-sm transition-colors"
                whileHover={{ x: 6 }}
              >
                <Phone size={14} /> +1 (555) 816-6425
              </motion.a>
              <div className="flex items-center gap-2 text-primary-foreground/50 text-sm">
                <MapPin size={14} /> Caldas Novas - GO
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom line sweep */}
        <motion.div
          className="h-[1px] bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        />
        <motion.p
          className="text-primary-foreground/30 text-sm text-center pt-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          © {new Date().getFullYear()} Bless Marketing Estratégico. Todos os direitos reservados.
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
