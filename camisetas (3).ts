import { studioImages } from "@/assets/imagens";

export const CONTACT = {
  artist: "Yuji John Kaneda",
  studio: "Yuji Studio Tattoo",
  city: "Cianorte, Paraná",
  cnpj: "62.224.086/0001-93",
  whatsappDisplay: "(44) 99957-4807",
  whatsappNumber: "5544999574807",
  instagram: "@yuji_studiotattoo",
  instagramUrl: "https://www.instagram.com/yuji_studiotattoo/",
} as const;

export const artistImage = studioImages.artistPortrait;

export type PortfolioItem = {
  id: string;
  title: string;
  category: "Lettering" | "Floral";
  detail: string;
  image: string;
  alt: string;
  position?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "lettering-panturrilha",
    title: "Versos em movimento",
    category: "Lettering",
    detail: "Composição em preto e vermelho desenhada para acompanhar a panturrilha.",
    image: studioImages.calfTattoo,
    alt: "Tatuagem autoral de lettering em preto e vermelho na panturrilha",
    position: "50% 45%",
  },
  {
    id: "lettering-braco",
    title: "Texto contínuo",
    category: "Lettering",
    detail: "Lettering cursivo em tinta vermelha, distribuído ao longo do braço.",
    image: studioImages.sleeveTattoo,
    alt: "Fechamento de braço com lettering cursivo em tinta vermelha",
    position: "50% 45%",
  },
  {
    id: "floral-nomes",
    title: "Laços em flor",
    category: "Floral",
    detail: "Flor vermelha, nomes em caligrafia e um traço que transforma memória em desenho.",
    image: studioImages.floralTattoo,
    alt: "Tatuagem de flor vermelha com nomes em caligrafia preta formando um coração",
    position: "50% 50%",
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
