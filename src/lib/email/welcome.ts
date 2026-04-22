import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendWelcomeEmail(email: string, displayName: string) {
  try {
    await resend.emails.send({
      from: 'GermanMeister <onboarding@resend.dev>',
      to: email,
      subject: 'Willkommen bei GermanMeister — Dein B1 Deutsch Abenteuer beginnt!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #0a0f1e; color: #ffffff;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="font-size: 32px; color: #818cf8; margin-bottom: 8px;">GermanMeister</h1>
            <p style="color: #94a3b8; font-size: 16px;">OSD B1 Deutsch Lernplattform</p>
          </div>

          <div style="background: #1e293b; border-radius: 16px; padding: 32px; border: 1px solid #334155;">
            <h2 style="font-size: 24px; margin-top: 0;">Hallo ${displayName}!</h2>

            <p style="color: #cbd5e1; line-height: 1.7; font-size: 16px;">
              Willkommen bei GermanMeister! Du bist jetzt Teil einer Gemeinschaft von Lernenden, die
              ihr Deutsch aufs naechste Level bringen.
            </p>

            <div style="background: #312e81; border-radius: 12px; padding: 20px; margin: 24px 0; border-left: 4px solid #818cf8;">
              <p style="margin: 0; font-size: 16px; color: #e0e7ff;">
                Dein erster Schritt: Gehe zu deinem Dashboard und beginne mit deiner ersten
                Vokabel-Session. Vokabeln lernen mit Spaced Repetition ist scientifisch
                bewiesen — du wirst schneller Fortschritte sehen als mit jeder anderen Methode.
              </p>
            </div>

            <div style="margin-top: 32px; text-align: center;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://germanmeister.app'}/dashboard"
                 style="display: inline-block; background: #4f46e5; color: #ffffff; padding: 14px 28px;
                        border-radius: 10px; text-decoration: none; font-weight: 600; font-size: 16px;">
                Zum Dashboard →
              </a>
            </div>
          </div>

          <div style="text-align: center; margin-top: 40px; color: #64748b; font-size: 13px;">
            <p style="margin: 0;">Viel Erfolg beim Lernen! 🍀</p>
            <p style="margin: 8px 0 0;">— Das GermanMeister Team</p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send welcome email:', error)
  }
}