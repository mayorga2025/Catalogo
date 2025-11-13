import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contacto" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-red-600 mb-4">
              Contáctanos
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              ¿Tienes preguntas o quieres hacer una reservación? Estamos aquí para ayudarte. 
              Contáctanos por tu medio preferido.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <Phone className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-2">Teléfono / WhatsApp</h4>
                  <p className="text-gray-600 mb-3">+505 0000 0000</p>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => window.open('https://wa.me/50500000000', '_blank')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Enviar mensaje
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-2">Correo Electrónico</h4>
                  <p className="text-gray-600 mb-3">info@trajestipicosnica.com</p>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => window.location.href = 'mailto:info@trajestipicosnica.com'}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar correo
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-2">Ubicación</h4>
                  <p className="text-gray-600">
                    Managua, Nicaragua<br />
                    <span className="text-sm">Entregas a domicilio disponibles</span>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Instagram className="h-6 w-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-2">Redes Sociales</h4>
                  <div className="flex gap-3">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1"
                      onClick={() => window.open('https://instagram.com', '_blank')}
                    >
                      <Instagram className="h-4 w-4 mr-2" />
                      Instagram
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1"
                      onClick={() => window.open('https://facebook.com', '_blank')}
                    >
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-red-600 to-blue-600 text-white p-8 text-center">
            <h3 className="text-white mb-3">
              Horario de Atención
            </h3>
            <div className="space-y-2 mb-6">
              <p>Lunes a Viernes: 9:00 AM - 6:00 PM</p>
              <p>Sábados: 9:00 AM - 2:00 PM</p>
              <p>Domingos: Cerrado</p>
            </div>
            <p className="text-white/90 text-sm">
              * Para eventos especiales, podemos coordinar horarios flexibles
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
