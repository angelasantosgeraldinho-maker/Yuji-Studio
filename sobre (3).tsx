import type { QuoteInput } from "./form-schemas";

export const QUOTE_EMAIL = "Musicayuji@gmail.com";

export function quoteMessage(data: QuoteInput, id: string, referenceCount: number) {
  const period = { manha: "Manhã", tarde: "Tarde", noite: "Noite", flexivel: "Flexível" }[data.preferredPeriod];
  const date = data.preferredDate.split("-").reverse().join("/");
  const idea = data.idea.length > 400 ? `${data.idea.slice(0, 400)}…` : data.idea;
  return `*NOVO ORÇAMENTO | YUJI STUDIO*\n*Cliente:* ${data.name}\n*WhatsApp:* ${data.whatsapp}\n*Tatuagem:* ${data.tattooType === "autoral" ? "Autoral" : "Não autoral"}\n*Local / tamanho:* ${data.bodyLocation} · ${data.sizeCm} cm\n*Preferência:* ${date} · ${period}\n*Primeira tatuagem:* ${data.firstTattoo === "sim" ? "Sim" : "Não"}\n\n*Ideia:* ${idea}\n\n*Referências:* ${referenceCount} imagem(ns)\n*Pedido:* ${id.slice(0, 8)}\nHorário e valor sujeitos à confirmação do estúdio.`;
}