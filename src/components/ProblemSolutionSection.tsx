import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

const problems = [
  "Empresa estagnada e perdendo faturamento a cada mês",
  "Sem presença digital e dependendo apenas de indicação",
  "Leads desorganizados espalhados em vários canais sem controle",
  "Investimento em marketing sem retorno mensurável",
];

const solutions = [
  "Estratégia de comunicação personalizada para sua marca",
  "Produção de conteúdo e tráfego pago direcionado",
  "Kommo CRM implementado: todos os leads centralizados com automação e funil de vendas inteligente",
  "Relatórios mensais com dados e métricas em dashboard próprio",
];

// ANIMATION STYLE: Clip-path curtain wipe reveal
const ProblemSolutionSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <>
    <section className="py-20 md:py-28 section-light" ref={ref}>
      <div className="container">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-heading font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Seu negócio <span className="text-gradient">merece crescer</span>
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto text-lg"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={inView ? { clipPath: "inset(0 0 0% 0)" } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Identificamos os desafios do seu negócio e entregamos soluções estratégicas que geram resultados reais.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={inView ? { clipPath: "inset(0 0% 0 0)" } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="card-elevated border-l-4 border-destructive/60"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center"
                animate={inView ? { rotate: [0, -10, 10, -5, 5, 0] } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </motion.div>
              <h3 className="text-xl font-heading font-bold">O Problema</h3>
            </div>
            <ul className="space-y-4">
              {problems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                  animate={inView ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            className="card-elevated border-l-4 border-secondary"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center"
                animate={inView ? { scale: [0, 1.3, 1] } : {}}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <CheckCircle className="w-5 h-5 text-secondary" />
              </motion.div>
              <h3 className="text-xl font-heading font-bold">A Solução</h3>
            </div>
            <ul className="space-y-4">
              {solutions.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-4 h-4 text-secondary mt-1 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={inView ? { opacity: 1, width: "auto" } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12 overflow-hidden mx-auto"
        >
          <motion.a
            href="#beneficios"
            className="inline-flex items-center gap-2 text-secondary font-heading font-semibold transition-all"
            whileHover={{ gap: "1rem", x: 5 }}
          >
            Conheça nossos serviços <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>

    {/* Wave divider */}
    <div className="relative -mt-1">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill="hsl(262, 20%, 97%)"
        />
        <path
          d="M0,80 C360,20 720,100 1080,40 C1260,20 1380,50 1440,80 L1440,120 L0,120 Z"
          fill="hsl(262, 20%, 97%)"
          opacity="0.5"
        />
      </svg>
    </div>
    </>
  );
};

export default ProblemSolutionSection;
