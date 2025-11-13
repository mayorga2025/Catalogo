import { CostumeCard } from "./CostumeCard";

export function CatalogSection() {
  const costumes = [
    {
      id: 1,
      name: "Traje Típico Mestizaje",
      description: "Vestido tradicional con bordados florales coloridos, ideal para presentaciones folclóricas y festividades patrias.",
      image: "https://images.unsplash.com/photo-1698509812263-562c759affcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG5pY2FyYWd1YW4lMjBkcmVzc3xlbnwxfHx8fDE3NjMwNTYyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 500",
      sizes: ["S", "M", "L", "XL"],
      category: "Mujer"
    },
    {
      id: 2,
      name: "Traje de Güegüense",
      description: "Vestuario tradicional del famoso baile del Güegüense, patrimonio cultural de Nicaragua. Incluye máscara y accesorios.",
      image: "https://images.unsplash.com/photo-1761299146752-9b375efd4eaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGZvbGslMjBjb3N0dW1lfGVufDF8fHx8MTc2MzA1NjI3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 700",
      sizes: ["M", "L", "XL"],
      category: "Hombre"
    },
    {
      id: 3,
      name: "Vestido de Indita",
      description: "Hermoso vestido de colores vibrantes con encajes y cintas, perfecto para bailes folclóricos y celebraciones.",
      image: "https://images.unsplash.com/photo-1625989744655-9bff7a23dac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzYzMDU2Mjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 550",
      sizes: ["XS", "S", "M", "L"],
      category: "Mujer"
    },
    {
      id: 4,
      name: "Traje de Palo de Mayo",
      description: "Conjunto festivo de la costa caribeña nicaragüense, con colores brillantes y estilo único de la región atlántica.",
      image: "https://images.unsplash.com/photo-1594590778587-2edc9457689e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHRyYWRpdGlvbmFsJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYzMDU2Mjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 600",
      sizes: ["S", "M", "L"],
      category: "Mujer"
    },
    {
      id: 5,
      name: "Traje de Campesino",
      description: "Vestimenta tradicional del campesino nicaragüense, incluye sombrero, camisa y pantalón típico. Auténtico y elegante.",
      image: "https://images.unsplash.com/photo-1698509812263-562c759affcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG5pY2FyYWd1YW4lMjBkcmVzc3xlbnwxfHx8fDE3NjMwNTYyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 450",
      sizes: ["M", "L", "XL"],
      category: "Hombre"
    },
    {
      id: 6,
      name: "Traje Típico Infantil",
      description: "Adorable versión infantil del traje típico nicaragüense, perfecto para presentaciones escolares y actos culturales.",
      image: "https://images.unsplash.com/photo-1625989744655-9bff7a23dac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHRyYWRpdGlvbmFsJTIwZHJlc3N8ZW58MXx8fHwxNzYzMDU2Mjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "C$ 350",
      sizes: ["4", "6", "8", "10", "12"],
      category: "Niños"
    }
  ];

  return (
    <section id="catalogo" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-red-600 mb-4">
            Nuestro Catálogo
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra colección de trajes típicos nicaragüenses. Cada pieza es cuidadosamente 
            seleccionada para mantener la autenticidad y belleza de nuestras tradiciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {costumes.map((costume) => (
            <CostumeCard key={costume.id} costume={costume} />
          ))}
        </div>

        <div className="mt-12 text-center bg-blue-50 p-8 rounded-lg">
          <h3 className="text-blue-900 mb-2">
            ¿No encuentras lo que buscas?
          </h3>
          <p className="text-gray-700 mb-4">
            Contáctanos y con gusto te ayudaremos a encontrar el traje perfecto para tu evento.
          </p>
        </div>
      </div>
    </section>
  );
}
