import { useState } from "react";
import { Menu, X, Instagram, Facebook, ChevronDown, Cake } from "lucide-react";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollTo(id), 50);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <button onClick={() => go("inicio")} className="flex items-center gap-2 group">
          <Cake className="h-7 w-7 text-primary transition-smooth group-hover:scale-110" />
          <span className="font-display text-2xl font-semibold tracking-tight">
            Delícias <span className="text-primary italic">Bellale</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <button onClick={() => go("sobre")} className="hover:text-primary transition-smooth">Sobre</button>

          <div className="relative" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
            <button className="flex items-center gap-1 hover:text-primary transition-smooth">
              Produtos <ChevronDown className="h-4 w-4" />
            </button>
            {productsOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 animate-fade-in">
                <div className="bg-card border border-border/50 rounded-xl shadow-soft p-2 min-w-44">
                  {[
                    { id: "bolo", label: "Bolos" },
                    { id: "brigadeiro", label: "Brigadeiros" },
                    { id: "torta", label: "Tortas" },
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setProductsOpen(false); go("produtos"); window.dispatchEvent(new CustomEvent("filter-category", { detail: c.id })); }}
                      className="block w-full text-left px-4 py-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-smooth"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button onClick={() => go("contato")} className="hover:text-primary transition-smooth">Contato</button>

          <div className="flex items-center gap-3 pl-4 border-l border-border/60">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-smooth">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-smooth">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </nav>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur animate-fade-in">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-3">
            <button onClick={() => go("sobre")} className="text-left py-2">Sobre</button>
            <button onClick={() => go("produtos")} className="text-left py-2">Produtos</button>
            <button onClick={() => go("contato")} className="text-left py-2">Contato</button>
            <div className="flex gap-4 pt-2">
              <a href="https://instagram.com" aria-label="Instagram"><Instagram className="h-5 w-5 text-primary" /></a>
              <a href="https://facebook.com" aria-label="Facebook"><Facebook className="h-5 w-5 text-primary" /></a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
