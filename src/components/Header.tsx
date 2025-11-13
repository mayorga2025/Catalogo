import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-8 w-8 text-red-600" />
            <div>
              <h1 className="text-red-600">Trajes Típicos de Nicaragua</h1>
              <p className="text-xs text-gray-600">Alquiler de vestimenta tradicional</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("catalogo")}
              className="text-gray-700 hover:text-red-600 transition-colors"
            >
              Catálogo
            </button>
            <button
              onClick={() => scrollToSection("emprendedor")}
              className="text-gray-700 hover:text-red-600 transition-colors"
            >
              Sobre Nosotros
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-gray-700 hover:text-red-600 transition-colors"
            >
              Contacto
            </button>
            <Button onClick={() => scrollToSection("contacto")}>
              Reservar Ahora
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3 border-t pt-4">
            <button
              onClick={() => scrollToSection("catalogo")}
              className="text-gray-700 hover:text-red-600 transition-colors text-left"
            >
              Catálogo
            </button>
            <button
              onClick={() => scrollToSection("emprendedor")}
              className="text-gray-700 hover:text-red-600 transition-colors text-left"
            >
              Sobre Nosotros
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-gray-700 hover:text-red-600 transition-colors text-left"
            >
              Contacto
            </button>
            <Button onClick={() => scrollToSection("contacto")} className="w-full">
              Reservar Ahora
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
