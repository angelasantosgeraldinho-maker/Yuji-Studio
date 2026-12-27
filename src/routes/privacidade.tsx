import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/page-head";
import { CONTACT, whatsappLink } from "@/lib/site-data";

export const Route = createFileRoute("/privacidade")({
  component: PrivacyPage,
  head: () => pageHead({ title: "Política de privacidade | Yuji Studio Tattoo", description: "Entenda como o Yuji Studio Tattoo trata dados enviados nos formulários, imagens de referência, cookies e estatísticas de visita.", path: "/privacidade" }),
});

function PrivacyPage() {
  return (
    <><PageIntro eyebrow="Privacidade · LGPD" title="Seus dados," accent="com clareza." description="Esta política explica o que acontece quando você navega pelo site ou envia um pedido ao Yuji Studio Tattoo." />
      <article className="legal-copy section-shell max-w-4xl py-14 text-sm md:py-20">
        <p><strong className="text-foreground">Responsável pelos dados:</strong> Yuji John Kaneda, MEI, CNPJ {CONTACT.cnpj}, Cianorte, Paraná. Para dúvidas ou solicitações sobre seus dados, fale pelo <a href={whatsappLink("Olá, Yuji! Gostaria de falar sobre meus dados pessoais enviados pelo site.")} target="_blank" rel="noreferrer">WhatsApp do estúdio</a>.</p>
        <h2>Dados que você envia</h2>
        <p>No orçamento, coletamos nome, WhatsApp, tipo de tatuagem, descrição da ideia, local do corpo, tamanho, data e período de preferência, se é sua primeira tatuagem e, quando você escolhe enviá-las, até cinco imagens de referência. Na lista das camisetas, coletamos nome, WhatsApp e, opcionalmente, tamanho habitual.</p>
        <p>Usamos esses dados para responder ao pedido, avaliar o projeto, organizar o atendimento, confirmar horários e avisar sobre o lançamento quando você pede esse contato. O envio exige seu consentimento, registrado junto ao pedido.</p>
        <h2>Onde as informações ficam</h2>
        <p>Os pedidos são armazenados no banco de dados do site. As imagens de referência ficam em armazenamento privado, sem acesso público. Cada novo pedido também pode gerar um aviso em texto ao responsável pelo estúdio, enviado pelo serviço Resend; o registro permanece no banco mesmo se o aviso falhar.</p>
        <p>Se você escolher abrir o WhatsApp depois de enviar, poderá encaminhar o resumo e anexar as referências. Em aparelhos compatíveis, o botão de compartilhar inclui o resumo e as imagens que você selecionou; você escolhe o aplicativo, o contato e confirma o envio. O site não envia mensagens automáticas de WhatsApp ou SMS e não confirma a entrega ao destinatário.</p>
        <h2>Estatísticas de visita</h2>
        <p>Usamos o Vercel Web Analytics para contar visitas: páginas visitadas, origem, país, navegador, sistema operacional e tipo de aparelho. Ele não usa cookies e não identifica você. A <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">política de privacidade da Vercel</a> explica como esses dados são tratados.</p>
        <h2>Armazenamento no navegador</h2>
        <p>A sua escolha no aviso de privacidade fica salva no navegador e pode ser alterada em “Configurações de cookies”, no rodapé.</p>
        <h2>Compartilhamento e conservação</h2>
        <p>Os dados são acessados pelos serviços necessários para hospedar, armazenar e operar o site e pelo responsável pelo atendimento. Não vendemos seus dados. Conservamos as informações pelo tempo necessário para atender ao pedido, cumprir obrigações legais e resolver questões relacionadas ao atendimento.</p>
        <h2>Seus direitos</h2>
        <p>Você pode pedir confirmação de tratamento, acesso, correção ou eliminação dos seus dados, além de revogar o consentimento para contatos futuros. Use o WhatsApp indicado acima. Podemos precisar confirmar sua identidade antes de atender à solicitação.</p>
        <p className="mt-10 text-xs">Última atualização: 27 de dezembro de 2026.</p>
      </article>
    </>
  );
}
