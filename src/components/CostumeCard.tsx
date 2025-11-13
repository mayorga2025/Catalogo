import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, Ruler } from "lucide-react";

interface Costume {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  sizes: string[];
  category: string;
}

interface CostumeCardProps {
  costume: Costume;
}

export function CostumeCard({ costume }: CostumeCardProps) {
  const handleReserve = () => {
    const message = `Hola! Me interesa alquilar el traje: ${costume.name}`;
    window.open(`https://wa.me/50500000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={costume.image}
          alt={costume.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-red-600">
          {costume.category}
        </Badge>
      </div>
      
      <CardHeader>
        <CardTitle>{costume.name}</CardTitle>
        <CardDescription>{costume.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Ruler className="h-4 w-4" />
          <span>Tallas: {costume.sizes.join(", ")}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Precio por día</p>
            <p className="text-red-600">{costume.price}</p>
          </div>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
      </CardContent>
      
      <CardFooter>
        <Button onClick={handleReserve} className="w-full">
          Reservar
        </Button>
      </CardFooter>
    </Card>
  );
}
