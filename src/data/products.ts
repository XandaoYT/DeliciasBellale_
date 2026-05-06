export type Category = "bolo" | "brigadeiro" | "torta";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
}

export const products: Product[] = [
  { id: "1", name: "Bolo Rosa Encantado", 
   description: "Massa de baunilha com recheio de morango e cobertura aveludada.", 
   price: 120, image: "/imagens/bolo.jpg", 
   category: "bolo" 
  },
  { id: "2", name: "Bolo Red Velvet", 
   description: "Clássico red velvet com cream cheese suave e delicado.", 
   price: 135, image: "/imagens/bolo.jpg", 
   category: "bolo" 
  },
  { id: "3", name: "Bolo Floral", 
   description: "Decorado com flores comestíveis, perfeito para chá da tarde.", 
   price: 150, image: "/imagens/bolo.jpg", 
   category: "bolo" 
  },
  { id: "4", name: "Brigadeiro Gourmet", 
   description: "Caixa com 12 brigadeiros artesanais com granulado belga.", 
   price: 35, image: "/imagens/brigadeiro.jpg", 
   category: "brigadeiro" 
  },
  { id: "5", name: "Brigadeiro Rosa", 
   description: "Sabor morango com chocolate branco e granulado rosa.", 
   price: 38, image: "/imagens/brigadeiro.jpg", 
   category: "brigadeiro" 
  },
  { id: "6", name: "Brigadeiro Pistache", 
   description: "Receita exclusiva com pistache italiano e chocolate ao leite.", 
   price: 42, image: "/imagens/brigadeiro.jpg", 
   category: "brigadeiro" 
  },
  { id: "7", name: "Torta de Frutas Vermelhas", 
   description: "Massa amanteigada com creme e mix de frutas frescas.", 
   price: 85, image: "/imagens/torta.jpg", 
   category: "torta" 
  },
  { id: "8", name: "Torta Limão Siciliano", 
   description: "Refrescante torta com merengue maçaricado.", 
   price: 78, image: "/imagens/torta.jpg", 
   category: "torta" 
  },
  { id: "9", name: "Torta Chocolate Trufado", 
   description: "Ganache cremosa sobre base crocante de cacau.", 
   price: 90, image: "/imagens/torta.jpg", 
   category: "torta" 
  },
];

export const WHATSAPP_NUMBER = "5511999999999";

export const buildWhatsAppLink = (productName: string, price: number) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Gostaria de pedir o produto: ${productName} - R$ ${price.toFixed(2).replace(".", ",")}`
  )}`;
