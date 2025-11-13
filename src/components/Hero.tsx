import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToCatalog = () => {
    const element = document.getElementById("catalogo");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-500 to-blue-600 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            🇳🇮 Orgullo Nicaragüense
          </div>
          <h2 className="text-white mb-6">
            Alquiler de Trajes Típicos de Nicaragua
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Celebra tus eventos especiales con la elegancia y tradición de nuestra cultura. 
            Ofrecemos una amplia selección de trajes típicos para todas las edades y ocasiones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={scrollToCatalog}
              className="bg-white text-red-600 hover:bg-gray-100"
            >
              Ver Catálogo
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
              className="border-white text-white hover:bg-white/10"
            >
              Contactar
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
