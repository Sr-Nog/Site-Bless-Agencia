import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PortfolioSection from "@/components/PortfolioSection";
import UrgencySection from "@/components/UrgencySection";
import ContactForm from "@/components/ContactForm";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <DifferentialsSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <UrgencySection />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default Index;
