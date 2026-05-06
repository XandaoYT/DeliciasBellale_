import { Instagram, Facebook, Cake } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/products";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-gradient-soft">
      <div className="container mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <Cake className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-semibold">Delícias Bellale</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Confeitaria artesanal feita com amor para adoçar seus melhores momentos.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-3">Contato</p>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="block text-sm text-muted-foreground hover:text-primary transition-smooth">
            (11) 99999-9999
          </a>
          <p className="text-sm text-muted-foreground mt-1">contato@deliciasbellale.com</p>
        </div>

        <div>
          <p className="font-semibold mb-3">Siga-nos</p>
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center text-primary hover:bg-gradient-pink hover:text-primary-foreground hover:border-transparent transition-smooth">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center text-primary hover:bg-gradient-pink hover:text-primary-foreground hover:border-transparent transition-smooth">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="container mx-auto px-6 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Delícias Bellale · Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}
