import heroImg from "@/assets/hero-sweets.jpg";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Doces artesanais da Delícias Bellale"
        width={1920}
        height={1280}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-background/40" />

      <div className="relative container mx-auto px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/70 backdrop-blur text-xs font-medium text-primary border border-primary/20 animate-fade-in">
          <Heart className="h-3.5 w-3.5 fill-primary" /> Confeitaria artesanal
        </span>
        <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-4xl mx-auto animate-fade-in">
          Transformando momentos em <em className="text-primary">doces inesquecíveis</em>
        </h1>
        <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl mx-auto animate-fade-in">
          Bolos, brigadeiros e tortas feitos com carinho para tornar cada ocasião ainda mais especial.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 animate-fade-in">
          <Button
            size="lg"
            onClick={() => document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-gradient-pink text-primary-foreground shadow-glow hover:scale-105 transition-smooth rounded-full px-8 h-12"
          >
            Ver Produtos
          </Button>
        </div>
      </div>
    </section>
  );
}
