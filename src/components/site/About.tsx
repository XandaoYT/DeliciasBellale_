import { Sparkles, Award, HeartHandshake } from "lucide-react";

const features = [
  { icon: Sparkles, title: "Ingredientes selecionados", text: "Trabalhamos só com matérias-primas de alta qualidade." },
  { icon: Award, title: "Receitas exclusivas", text: "Sabores criados com técnica e muito carinho." },
  { icon: HeartHandshake, title: "Feito sob encomenda", text: "Cada doce é preparado especialmente para você." },
];

export function About() {
  return (
    <section id="sobre" className="py-24 bg-gradient-soft">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Sobre nós</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-display">A doçura que adoça sua história</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            A Delícias Bellale nasceu do amor pela confeitaria artesanal. Cada criação é pensada para ser tão linda quanto saborosa, transformando momentos cotidianos em memórias afetivas.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-8 rounded-2xl bg-card border border-border/50 shadow-soft hover:-translate-y-1 transition-smooth text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent text-primary mb-4">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
