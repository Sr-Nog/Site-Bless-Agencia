import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send } from "lucide-react";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(2, "Nome é obrigatório").max(100),
  phone: z.string().trim().min(10, "Telefone inválido").max(20),
  email: z.string().trim().email("E-mail inválido").max(255),
  city: z.string().trim().min(2, "Cidade é obrigatória").max(100),
  message: z.string().trim().max(1000).optional(),
  terms: z.literal(true, { errorMap: () => ({ message: "Aceite os termos" }) }),
});

type FormData = z.infer<typeof formSchema>;

// ANIMATION STYLE: Wave bottom-up with stagger
const ContactForm = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", message: "", terms: false });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handleChange = (field: string, value: string | boolean) => {
    if (field === "phone" && typeof value === "string") {
      value = formatPhone(value);
    }
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = formSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    const msg = encodeURIComponent(
      `Olá, Bless Marketing Estratégico! Vim através do site.\n\nNome: ${form.name}\nTelefone: ${form.phone}\nE-mail: ${form.email}\nCidade: ${form.city}\nMensagem: ${form.message || "Não informada"}`
    );
    window.open(`https://wa.me/15558166425?text=${msg}`, "_blank");
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-lg border bg-primary-foreground/5 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:ring-2 focus:ring-secondary transition-all duration-300 ${
      errors[field] ? "border-destructive" : "border-primary-foreground/10"
    }`;

  // Each form row enters from bottom with a wave-like sine curve offset
  const waveDelay = (i: number) => 0.15 + i * 0.06;
  const waveY = 60;

  return (
    <section id="contato" className="py-20 md:py-28 section-accent" ref={ref}>
      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Title rises from bottom with rotation */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 15 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
            style={{ perspective: "600px" }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Solicite uma <span className="text-gradient">Proposta</span>
            </h2>
            <p className="text-primary-foreground/60 text-lg">
              Preencha o formulário abaixo e nossa equipe entrará em contato rapidamente
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-5"
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: waveY, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: waveDelay(0), type: "spring" as const, stiffness: 100 }}
              >
                <input type="text" placeholder="Nome completo *" value={form.name} onChange={(e) => handleChange("name", e.target.value)} className={inputClass("name")} aria-label="Nome completo" />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: waveY, x: 20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: waveDelay(1), type: "spring" as const, stiffness: 100 }}
              >
                <input type="tel" placeholder="Telefone/WhatsApp *" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className={inputClass("phone")} aria-label="Telefone" />
                {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
              </motion.div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: waveY, x: -20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: waveDelay(2), type: "spring" as const, stiffness: 100 }}
              >
                <input type="email" placeholder="E-mail *" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass("email")} aria-label="E-mail" />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: waveY, x: 20 }}
                animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ delay: waveDelay(3), type: "spring" as const, stiffness: 100 }}
              >
                <input type="text" placeholder="Cidade *" value={form.city} onChange={(e) => handleChange("city", e.target.value)} className={inputClass("city")} aria-label="Cidade" />
                {errors.city && <p className="text-destructive text-xs mt-1">{errors.city}</p>}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: waveY }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: waveDelay(4), type: "spring" as const, stiffness: 100 }}
            >
              <textarea placeholder="Mensagem / Interesse (opcional)" rows={4} value={form.message} onChange={(e) => handleChange("message", e.target.value)} className={inputClass("message")} aria-label="Mensagem" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: waveY }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: waveDelay(5), type: "spring" as const, stiffness: 100 }}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={form.terms} onChange={(e) => handleChange("terms", e.target.checked)} className="mt-1 w-4 h-4 accent-secondary" />
                <span className="text-sm text-primary-foreground/60">
                  Concordo com os termos de uso e política de privacidade. *
                </span>
              </label>
              {errors.terms && <p className="text-destructive text-xs mt-1">{errors.terms}</p>}
            </motion.div>

            <motion.button
              type="submit"
              className="btn-accent w-full flex items-center justify-center gap-2 text-lg"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: waveDelay(6), type: "spring" as const, stiffness: 120 }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px hsl(262,100%,66%/0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              <Send size={20} /> Enviar pelo WhatsApp
            </motion.button>

            <motion.p
              className="text-center text-primary-foreground/30 text-xs"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: waveDelay(7) }}
            >
              Ou envie um e-mail para: heloysa@blessmkt.com
            </motion.p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
