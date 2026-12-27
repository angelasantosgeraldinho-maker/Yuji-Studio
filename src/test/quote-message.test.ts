import { describe, expect, it } from "vitest";
import { quoteSchema } from "@/lib/form-schemas";
import { quoteMessage, QUOTE_EMAIL } from "@/lib/quote-message";
import { whatsappLink } from "@/lib/site-data";

const input = quoteSchema.parse({ name: "Ana Silva", whatsapp: "44999999999", tattooType: "nao-autoral", idea: "Uma flor vermelha no braço", bodyLocation: "Antebraço", sizeCm: "12,5", preferredDate: "2099-12-23", preferredPeriod: "tarde", firstTattoo: "sim", consent: "on", trap: "" });

describe("Encaminhamento de orçamento", () => {
  it("destina o resumo ao número informado", () => {
    const url = new URL(whatsappLink(quoteMessage(input, "abcd1234-1234", 2)));
    expect(url.pathname).toBe("/5544999574807");
    expect(QUOTE_EMAIL).toBe("Musicayuji@gmail.com");
  });
  it("destaca dados, horário e referências sem confirmar a sessão", () => {
    const message = quoteMessage(input, "abcd1234-1234", 2);
    expect(message).toContain("*NOVO ORÇAMENTO | YUJI STUDIO*");
    expect(message).toContain("*Tatuagem:* Não autoral");
    expect(message).toContain("Antebraço · 12.5 cm");
    expect(message).toContain("23/12/2099 · Tarde");
    expect(message).toContain("*Referências:* 2 imagem(ns)");
    expect(message).toContain("sujeitos à confirmação");
  });
  it("mantém o resumo sucinto sem alterar a ideia original", () => {
    const data = { ...input, idea: "a".repeat(1500) };
    expect(quoteMessage(data, "abcd1234", 0)).toContain(`${"a".repeat(400)}…`);
    expect(data.idea).toHaveLength(1500);
  });
});