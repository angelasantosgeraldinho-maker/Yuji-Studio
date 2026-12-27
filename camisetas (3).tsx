type Notice = { subject: string; text: string };

// Aviso por e-mail ao responsável, via API do Resend. Uma falha aqui não perde o pedido.
export async function notifyOwner(notice: Notice, idempotencyKey: string): Promise<{ sent: boolean }> {
  const apiKey = process.env["RESEND_API_KEY"];
  const to = process.env["OWNER_EMAIL"];
  if (!apiKey || !to) return { sent: false };
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
      body: JSON.stringify({ from: process.env["EMAIL_FROM"] || "Yuji Studio <onboarding@resend.dev>", to, ...notice }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("Falha no aviso por e-mail", response.status);
    return { sent: response.ok };
  } catch (error) {
    console.error("Falha no aviso por e-mail", error);
    return { sent: false };
  }
}
