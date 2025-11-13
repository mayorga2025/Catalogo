import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CatalogSection } from "./components/CatalogSection";
import { AboutEntrepreneur } from "./components/AboutEntrepreneur";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-blue-50">
      <Header />
      <Hero />
      <CatalogSection />
      <AboutEntrepreneur />
      <ContactSection />
      <Footer />
    </div>
  );
}
