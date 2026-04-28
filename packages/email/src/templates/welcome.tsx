interface WelcomeEmailProps {
  verifyUrl: string;
}

export function WelcomeEmail({ verifyUrl }: WelcomeEmailProps): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify your email</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f9fafb; margin: 0; padding: 40px 16px; }
    .container { max-width: 480px; margin: 0 auto; background: #fff; border-radius: 8px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    h1 { font-size: 24px; font-weight: 700; color: #111; margin: 0 0 16px; }
    p { color: #444; line-height: 1.6; margin: 0 0 24px; }
    a.button { display: inline-block; background: #18181b; color: #fff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: 600; font-size: 14px; }
    .footer { margin-top: 32px; font-size: 12px; color: #999; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Verify your email</h1>
    <p>Thanks for signing up. Click the button below to verify your email address and get started.</p>
    <a class="button" href="${verifyUrl}">Verify email</a>
    <p class="footer">If you didn't create an account, you can safely ignore this email.</p>
  </div>
</body>
</html>`;
}
