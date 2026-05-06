import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/data/products";

export function Contact() {
  const address = "Rua das Flores, 123 - São Paulo, SP";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="contato" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Contato</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-display">Venha nos visitar</h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-3xl overflow-hidden border border-border/50 shadow-soft min-h-[360px]">
            <iframe
              title="Mapa Delícias Bellale"
              src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
              className="w-full h-full min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-3xl bg-card border border-border/50 shadow-soft p-8 md:p-10 flex flex-col gap-6">
            <div className="flex gap-4">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Endereço</p>
                <p className="text-muted-foreground text-sm mt-1">{address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-semibold">WhatsApp</p>
                <p className="text-muted-foreground text-sm mt-1">(11) 99999-9999</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="h-5 w-5 text-primary shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Horário</p>
                <p className="text-muted-foreground text-sm mt-1">Seg a Sáb · 9h às 19h</p>
              </div>
            </div>

            <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-4">
              <Button asChild className="rounded-full bg-gradient-pink text-primary-foreground hover:scale-105 transition-smooth">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  Abrir no Maps <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
