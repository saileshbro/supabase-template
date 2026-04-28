import { Resend } from "resend";
import { WelcomeEmail } from "./templates/welcome.tsx";

let resend: Resend | null = null;

function getResend(): Resend {
  if (!resend) {
    const apiKey = (globalThis as any).Deno
      ? (globalThis as any).Deno.env.get("RESEND_API_KEY")
      : process.env.RESEND_API_KEY;
    resend = new Resend(apiKey);
  }
  return resend;
}

function getFromEmail(): string {
  return (globalThis as any).Deno
    ? ((globalThis as any).Deno.env.get("RESEND_FROM_EMAIL") ?? "noreply@example.com")
    : (process.env.RESEND_FROM_EMAIL ?? "noreply@example.com");
}

export async function sendWelcomeEmail({
  to,
  verifyUrl,
}: {
  to: string;
  verifyUrl: string;
}): Promise<void> {
  const { error } = await getResend().emails.send({
    from: getFromEmail(),
    to,
    subject: "Verify your email",
    html: WelcomeEmail({ verifyUrl }),
  });

  if (error) {
    console.error("[email] Failed to send welcome email:", error);
  }
}
