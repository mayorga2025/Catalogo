import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { Heart, Award, Users, Clock } from "lucide-react";

export function AboutEntrepreneur() {
  const features = [
    {
      icon: Heart,
      title: "Pasión por la Cultura",
      description: "Amamos y respetamos nuestras tradiciones nicaragüenses"
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description: "Trajes auténticos en excelente estado"
    },
    {
      icon: Users,
      title: "Atención Personalizada",
      description: "Te ayudamos a elegir el traje perfecto"
    },
    {
      icon: Clock,
      title: "Servicio Rápido",
      description: "Reservas flexibles y entrega puntual"
    }
  ];

  return (
    <section id="emprendedor" className="py-16 md:py-24 bg-gradient-to-b from-white to-red-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-red-600 mb-4">
              Sobre Nuestro Emprendimiento
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Somos un emprendimiento nicaragüense dedicado a preservar y promover 
              nuestra riqueza cultural a través del alquiler de trajes típicos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1605404991190-ee36da15632c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBidXNpbmVzcyUyMG93bmVyfGVufDF8fHx8MTc2MzA1NjI3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Emprendedor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-lg -z-10"></div>
            </div>

            <div className="space-y-6">
              <h3 className="text-blue-900">
                Nuestra Historia
              </h3>
              <p className="text-gray-700">
                Nace de la pasión por mantener vivas nuestras tradiciones nicaragüenses. 
                Cada traje en nuestro catálogo cuenta una historia, representa una región 
                o celebra un aspecto único de nuestra cultura.
              </p>
              <p className="text-gray-700">
                Nos especializamos en ofrecer trajes típicos de alta calidad para eventos 
                escolares, presentaciones folclóricas, celebraciones patrias, bodas y 
                cualquier ocasión especial donde quieras lucir con orgullo nuestras raíces.
              </p>
              <div className="bg-red-100 border-l-4 border-red-600 p-4 rounded">
                <p className="text-red-900">
                  <strong>Nuestra Misión:</strong> Hacer accesible la vestimenta tradicional 
                  nicaragüense para que cada persona pueda celebrar y honrar nuestra cultura 
                  en sus momentos especiales.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 bg-blue-900 text-white rounded-lg p-8 md:p-12 text-center">
            <h3 className="text-white mb-4">
              ¿Por qué elegirnos?
            </h3>
            <p className="max-w-3xl mx-auto mb-6">
              Somos más que un simple servicio de alquiler. Somos guardianes de nuestra cultura, 
              comprometidos con la excelencia en cada detalle. Trabajamos con amor y dedicación 
              para que tu experiencia sea memorable y auténtica.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/20 px-4 py-2 rounded-full">✓ Precios accesibles</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">✓ Variedad de tallas</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">✓ Trajes limpios y cuidados</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">✓ Asesoría personalizada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
