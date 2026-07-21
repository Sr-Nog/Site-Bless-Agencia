import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";


import ProjectContent from "./PortfolioContent";
import chicago1 from "@/assets/portfolio/chicago-1.png";
import chicago2 from "@/assets/portfolio/chicago-2.png";
import chicago3 from "@/assets/portfolio/chicago-3.png";
import chicago4 from "@/assets/portfolio/chicago-4.png";
import arizona from "@/assets/portfolio/arizona.png";
import arizona2 from "@/assets/portfolio/arizona-2.png";
import arizona3 from "@/assets/portfolio/arizona-3.png";
import arizona4 from "@/assets/portfolio/arizona-4.png";
import pulsefit1 from "@/assets/portfolio/pulsefit-1.png";
import pulsefit2 from "@/assets/portfolio/pulsefit-2.png";
import pulsefit3 from "@/assets/portfolio/pulsefit-3.png";
import pulsefit4 from "@/assets/portfolio/pulsefit-4.png";
import pulsefit5 from "@/assets/portfolio/pulsefit-5.png";
import pulsefit6 from "@/assets/portfolio/pulsefit-6.png";
import singapura1 from "@/assets/portfolio/singapura-1.png";
import singapura2 from "@/assets/portfolio/singapura-2.png";
import singapura3 from "@/assets/portfolio/singapura-3.png";
import singapura4 from "@/assets/portfolio/singapura-4.png";
import singapura5 from "@/assets/portfolio/singapura-5.png";
import singapura6 from "@/assets/portfolio/singapura-6.png";
import chicago7 from "@/assets/portfolio/chicago-7.png";
import chicago8 from "@/assets/portfolio/chicago-8.png";
import chicago9 from "@/assets/portfolio/chicago-9.png";
import arizona9 from "@/assets/portfolio/arizona-9.png";
import arizona10 from "@/assets/portfolio/arizona-10.png";
import singapura9 from "@/assets/portfolio/singapura-9.png";
import singapura10 from "@/assets/portfolio/singapura-10.png";
import singapura11 from "@/assets/portfolio/singapura-11.png";
import singapura12 from "@/assets/portfolio/singapura-12.png";
import andressa1 from "@/assets/portfolio/andressa-1.png";
import andressa2 from "@/assets/portfolio/andressa-2.png";
import andressa3 from "@/assets/portfolio/andressa-3.png";
import andressa4 from "@/assets/portfolio/andressa-4.png";
import alexrosa1 from "@/assets/portfolio/alexrosa-1.png";
import alexrosa2 from "@/assets/portfolio/alexrosa-2.png";
import andressa5 from "@/assets/portfolio/andressa-5.png";
import alexrosa3 from "@/assets/portfolio/alexrosa-3.png";
import alexrosa4 from "@/assets/portfolio/alexrosa-4.png";
import alexrosa5 from "@/assets/portfolio/alexrosa-5.png";
import alexrosa6 from "@/assets/portfolio/alexrosa-6.png";
import alexrosa7 from "@/assets/portfolio/alexrosa-7.png";
import andressa6 from "@/assets/portfolio/andressa-6.png";
import andressa7 from "@/assets/portfolio/andressa-7.png";
import andressa8 from "@/assets/portfolio/andressa-8.png";
import andressa9 from "@/assets/portfolio/andressa-9.png";
import andressa10 from "@/assets/portfolio/andressa-10.png";
import andressa11 from "@/assets/portfolio/andressa-11.png";
import andressa12 from "@/assets/portfolio/andressa-12.png";
import alexrosa8 from "@/assets/portfolio/alexrosa-8.png";
import alexrosa9 from "@/assets/portfolio/alexrosa-9.png";
import andressa13 from "@/assets/portfolio/andressa-13.png";
import andressa14 from "@/assets/portfolio/andressa-14.png";
import andressa15 from "@/assets/portfolio/andressa-15.png";
import andressa16 from "@/assets/portfolio/andressa-16.png";
import websiteSingapura from "@/assets/portfolio/website-singapura.png";
import websiteAndressa from "@/assets/portfolio/website-andressa.png";
import websiteAmecohub from "@/assets/portfolio/website-amecohub.png";

const categories = ["Todos", "Restaurante", "Academia", "Madeireira", "Parque", "Advocacia", "Sites"];

interface Project {
  src: string;
  client: string;
  category: string;
  href?: string;
}

const allProjects: Project[] = [
  { src: chicago1, client: "Chicago", category: "Restaurante" },
  { src: pulsefit5, client: "PulseFit", category: "Academia" },
  { src: singapura1, client: "Singapura Jumping Park", category: "Parque" },
  { src: arizona, client: "Madeireira Arizona", category: "Madeireira" },
  { src: andressa1, client: "Andressa Martins", category: "Advocacia" },
  { src: pulsefit4, client: "PulseFit", category: "Academia" },
  { src: chicago3, client: "Chicago", category: "Restaurante" },
  { src: alexrosa5, client: "Alex Rosa", category: "Advocacia" },
  { src: singapura4, client: "Singapura Jumping Park", category: "Parque" },
  { src: arizona2, client: "Madeireira Arizona", category: "Madeireira" },
  { src: andressa6, client: "Andressa Martins", category: "Advocacia" },
  { src: pulsefit2, client: "PulseFit", category: "Academia" },
  { src: alexrosa1, client: "Alex Rosa", category: "Advocacia" },
  { src: chicago2, client: "Chicago", category: "Restaurante" },
  { src: singapura6, client: "Singapura Jumping Park", category: "Parque" },
  { src: arizona3, client: "Madeireira Arizona", category: "Madeireira" },
  { src: andressa2, client: "Andressa Martins", category: "Advocacia" },
  { src: pulsefit6, client: "PulseFit", category: "Academia" },
  { src: alexrosa8, client: "Alex Rosa", category: "Advocacia" },
  { src: chicago4, client: "Chicago", category: "Restaurante" },
  { src: singapura5, client: "Singapura Jumping Park", category: "Parque" },
  { src: arizona4, client: "Madeireira Arizona", category: "Madeireira" },
  { src: alexrosa6, client: "Alex Rosa", category: "Advocacia" },
  { src: pulsefit1, client: "PulseFit", category: "Academia" },
  { src: andressa7, client: "Andressa Martins", category: "Advocacia" },
  { src: singapura2, client: "Singapura Jumping Park", category: "Parque" },
  { src: andressa3, client: "Andressa Martins", category: "Advocacia" },
  { src: pulsefit3, client: "PulseFit", category: "Academia" },
  { src: alexrosa9, client: "Alex Rosa", category: "Advocacia" },
  { src: singapura3, client: "Singapura Jumping Park", category: "Parque" },
  { src: chicago7, client: "Chicago", category: "Restaurante" },
  { src: andressa13, client: "Andressa Martins", category: "Advocacia" },
  { src: alexrosa7, client: "Alex Rosa", category: "Advocacia" },
  { src: andressa8, client: "Andressa Martins", category: "Advocacia" },
  { src: chicago8, client: "Chicago", category: "Restaurante" },
  { src: chicago9, client: "Chicago", category: "Restaurante" },
  { src: arizona9, client: "Madeireira Arizona", category: "Madeireira" },
  { src: arizona10, client: "Madeireira Arizona", category: "Madeireira" },
  { src: andressa4, client: "Andressa Martins", category: "Advocacia" },
  { src: andressa14, client: "Andressa Martins", category: "Advocacia" },
  { src: andressa9, client: "Andressa Martins", category: "Advocacia" },
  { src: singapura9, client: "Singapura Jumping Park", category: "Parque" },
  { src: singapura10, client: "Singapura Jumping Park", category: "Parque" },
  { src: andressa10, client: "Andressa Martins", category: "Advocacia" },
  { src: singapura11, client: "Singapura Jumping Park", category: "Parque" },
  { src: singapura12, client: "Singapura Jumping Park", category: "Parque" },
  { src: andressa5, client: "Andressa Martins", category: "Advocacia" },
  { src: andressa11, client: "Andressa Martins", category: "Advocacia" },
  { src: alexrosa2, client: "Alex Rosa", category: "Advocacia" },
  { src: andressa12, client: "Andressa Martins", category: "Advocacia" },
  { src: andressa15, client: "Andressa Martins", category: "Advocacia" },
  { src: alexrosa3, client: "Alex Rosa", category: "Advocacia" },
  { src: andressa16, client: "Andressa Martins", category: "Advocacia" },
  { src: alexrosa4, client: "Alex Rosa", category: "Advocacia" },
  { src: websiteSingapura, client: "Singapura Jumping Park", category: "Sites", href: "https://singapurajumpingpark.com.br/" },
  { src: websiteAndressa, client: "Andressa Martins", category: "Sites", href: "https://andressamartinscosta.com.br/" },
  { src: websiteAmecohub, client: "Amecohub", category: "Sites", href: "https://amecohub.com.br/" },
];

const ITEMS_PER_PAGE = 8;
const ROTATION_INTERVAL = 5000;

const PortfolioSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("Todos");
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(0);

  const filtered = active === "Todos" ? allProjects : allProjects.filter((p) => p.category === active);
  
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  // Auto-rotate pages when not showing all
  useEffect(() => {
    if (showAll || totalPages <= 1) return;
    const interval = setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, ROTATION_INTERVAL);
    return () => clearInterval(interval);
  }, [showAll, totalPages, active]);

  // Reset page when filter changes
  useEffect(() => {
    setPage(0);
    setShowAll(false);
  }, [active]);

  const visible = showAll
    ? filtered
    : filtered.slice(page * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE + ITEMS_PER_PAGE);

  return (
    <section id="portfolio" className="py-20 md:py-28 section-light" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Nosso <span className="text-gradient">Portfólio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Conheça alguns dos projetos que desenvolvemos para nossos clientes
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => { setActive(cat); setShowAll(false); }}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-secondary text-secondary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-secondary/10"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid with AnimatePresence for filter transitions */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={`${active}-${project.src}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ scale: 1.03, zIndex: 10 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer"
              >
                {/* Wrap content in link if project.href exists, otherwise just div */}
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                    <ProjectContent project={project} />
                  </a>
                ) : (
                  <ProjectContent project={project} />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Page indicators + controls */}
        {!showAll && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === page ? "bg-secondary w-6" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        )}

        {filtered.length > ITEMS_PER_PAGE && !showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-4"
          >
            <motion.button
              onClick={() => setShowAll(true)}
              className="btn-outline-accent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Todos os Projetos
            </motion.button>
          </motion.div>
        )}

        {showAll && filtered.length > ITEMS_PER_PAGE && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <motion.button
              onClick={() => { setShowAll(false); setPage(0); }}
              className="btn-outline-accent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Menos
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PortfolioSection;
