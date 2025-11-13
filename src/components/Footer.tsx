import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 mb-2">
            Hecho con <Heart className="h-4 w-4 text-red-500 fill-red-500" /> en Nicaragua
          </p>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Trajes Típicos de Nicaragua. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Preservando nuestra cultura, una prenda a la vez 🇳🇮
          </p>
        </div>
      </div>
    </footer>
  );
}
