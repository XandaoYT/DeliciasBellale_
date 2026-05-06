import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Products } from "@/components/site/Products";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Delícias Bellale — Confeitaria Artesanal" },
      { name: "description", content: "Bolos, brigadeiros e tortas artesanais feitos com carinho. Peça pelo WhatsApp e adoce seu momento especial." },
      { property: "og:title", content: "Delícias Bellale — Confeitaria Artesanal" },
      { property: "og:description", content: "Doces artesanais para tornar seus momentos inesquecíveis." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Header />
      <Hero />
      <Products />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
