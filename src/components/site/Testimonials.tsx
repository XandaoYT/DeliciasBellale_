import { Star } from "lucide-react";

const testimonials = [
  { name: "Mariana S.", rating: 5, text: "Os bolos são uma obra de arte! Encantou todos no aniversário da minha filha." },
  { name: "Carolina R.", rating: 5, text: "Brigadeiros incríveis, sabor caseiro e apresentação impecável. Recomendo demais!" },
  { name: "Juliana M.", rating: 5, text: "A torta de frutas vermelhas é simplesmente divina. Atendimento maravilhoso!" },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gradient-soft">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Depoimentos</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-display">Quem provou, ama</h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-8 rounded-2xl bg-card border border-border/50 shadow-soft">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-foreground/80 italic leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-pink flex items-center justify-center text-primary-foreground font-semibold">
                  {t.name[0]}
                </div>
                <span className="font-medium">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
