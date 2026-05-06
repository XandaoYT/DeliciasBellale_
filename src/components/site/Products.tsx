import { useEffect, useState } from "react";
import { products, buildWhatsAppLink, type Category } from "@/data/products";
import { Button } from "@/components/ui/button";

const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "bolo", label: "Bolos" },
  { id: "brigadeiro", label: "Brigadeiros" },
  { id: "torta", label: "Tortas" },
];

export function Products() {
  const [filter, setFilter] = useState<Category | "all">("all");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Category;
      setFilter(detail);
    };
    window.addEventListener("filter-category", handler);
    return () => window.removeEventListener("filter-category", handler);
  }, []);

  const list = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="produtos" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Cardápio</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-display">Nossas delícias</h2>
          <p className="mt-4 text-muted-foreground">Escolha seu favorito e peça direto pelo WhatsApp.</p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-smooth border ${
                filter === c.id
                  ? "bg-gradient-pink text-primary-foreground border-transparent shadow-soft"
                  : "bg-background border-border hover:border-primary/40 hover:text-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((p) => (
            <article key={p.id} className="group rounded-3xl bg-card border border-border/50 overflow-hidden shadow-soft hover:shadow-glow hover:-translate-y-1 transition-smooth animate-fade-in">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-2xl font-semibold text-primary">
                    R$ {p.price.toFixed(2).replace(".", ",")}
                  </span>
                  <Button asChild className="rounded-full bg-gradient-pink text-primary-foreground hover:scale-105 transition-smooth">
                    <a href={buildWhatsAppLink(p.name, p.price)} target="_blank" rel="noopener noreferrer">
                      Eu Quero
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
