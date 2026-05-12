import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  objectType: z.string().min(1),
  message: z.string().optional(),
  consent: z.boolean(),
  honeypot: z.string().max(0).optional(),
  productName: z.string().optional(),
})

const rateLimit = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowMs = parseInt(process.env['RATE_LIMIT_WINDOW_MS'] ?? '900000')
  const max = parseInt(process.env['RATE_LIMIT_MAX'] ?? '5')
  const entry = rateLimit.get(ip)

  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (entry.count >= max) return false
  entry.count++
  return true
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ message: 'Слишком много запросов. Попробуйте позже.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ message: 'Неверный формат запроса' }, { status: 400 })
  }

  const result = schema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ message: 'Неверные данные формы', errors: result.error.flatten() }, { status: 422 })
  }

  const { name, phone, email, objectType, message, honeypot, productName } = result.data

  if (honeypot && honeypot.length > 0) {
    return NextResponse.json({ message: 'OK' })
  }

  const text = [
    `📥 *Новая заявка с сайта АКВАТЕРМ*`,
    ``,
    `👤 *Имя:* ${name}`,
    `📞 *Телефон:* ${phone}`,
    `📧 *Email:* ${email}`,
    `🏭 *Тип объекта:* ${objectType}`,
    productName ? `📦 *Оборудование:* ${productName}` : null,
    message ? `💬 *Сообщение:* ${message}` : null,
    ``,
    `🕐 ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Yekaterinburg' })}`,
  ]
    .filter(Boolean)
    .join('\n')

  const sendTg = async () => {
    const token = process.env['TELEGRAM_BOT_TOKEN']
    const chatId = process.env['TELEGRAM_CHAT_ID']
    if (!token || !chatId) return

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
    })
  }

  const sendEmail = async () => {
    const smtpHost = process.env['SMTP_HOST']
    const smtpUser = process.env['SMTP_USER']
    const smtpPass = process.env['SMTP_PASS']
    const mailTo = process.env['MAIL_TO']

    if (!smtpHost || !smtpUser || !smtpPass || !mailTo) return

    const { createTransport } = await import('nodemailer')

    const transporter = createTransport({
      host: smtpHost,
      port: parseInt(process.env['SMTP_PORT'] ?? '465'),
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
    })

    const htmlBody = `
      <h2>Новая заявка с сайта АКВАТЕРМ</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px">
        <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold;width:160px">Имя</td><td style="padding:8px;border-bottom:1px solid #eee">${name}</td></tr>
        <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Телефон</td><td style="padding:8px;border-bottom:1px solid #eee"><a href="tel:${phone}">${phone}</a></td></tr>
        <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Email</td><td style="padding:8px;border-bottom:1px solid #eee"><a href="mailto:${email}">${email}</a></td></tr>
        <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Тип объекта</td><td style="padding:8px;border-bottom:1px solid #eee">${objectType}</td></tr>
        ${productName ? `<tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Оборудование</td><td style="padding:8px;border-bottom:1px solid #eee">${productName}</td></tr>` : ''}
        ${message ? `<tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Сообщение</td><td style="padding:8px;border-bottom:1px solid #eee">${message}</td></tr>` : ''}
      </table>
    `

    await transporter.sendMail({
      from: `"Сайт АКВАТЕРМ" <${smtpUser}>`,
      to: mailTo,
      subject: `Новая заявка от ${name}`,
      html: htmlBody,
    })
  }

  await Promise.allSettled([sendTg(), sendEmail()])

  return NextResponse.json({ message: 'OK' })
}
