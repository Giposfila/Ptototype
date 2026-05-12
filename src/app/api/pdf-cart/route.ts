import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    brand: z.string(),
  })).min(1),
  contact: z.object({
    name: z.string().min(2),
    phone: z.string().min(10),
    email: z.string().email(),
    company: z.string().optional(),
    objectType: z.string().optional(),
  }),
  deliveryMethod: z.enum(['download', 'email', 'telegram']).default('email'),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ message: 'Bad request' }, { status: 400 })
  }

  const result = schema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ message: 'Validation error', errors: result.error.flatten() }, { status: 422 })
  }

  const { items, contact, deliveryMethod } = result.data

  const itemsHtml = items
    .map((item, i) => `<tr><td style="padding:8px;border-bottom:1px solid #eee">${i + 1}</td><td style="padding:8px;border-bottom:1px solid #eee">${item.brand}</td><td style="padding:8px;border-bottom:1px solid #eee">${item.name}</td><td style="padding:8px;border-bottom:1px solid #eee">По запросу</td></tr>`)
    .join('')

  const htmlContent = `
<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><title>КП АКВАТЕРМ</title></head>
<body style="font-family:Arial,sans-serif;color:#333;max-width:800px;margin:0 auto;padding:20px">
  <div style="border-bottom:3px solid #003C82;padding-bottom:20px;margin-bottom:30px">
    <h1 style="color:#003C82;margin:0">АКВАТЕРМ</h1>
    <p style="color:#666;margin:5px 0 0">Коммерческое предложение</p>
  </div>

  <div style="margin-bottom:20px">
    <strong>Для:</strong> ${contact.name}${contact.company ? `, ${contact.company}` : ''}<br/>
    <strong>Телефон:</strong> ${contact.phone}<br/>
    <strong>Email:</strong> ${contact.email}
  </div>

  <table style="width:100%;border-collapse:collapse;margin-bottom:30px">
    <thead>
      <tr style="background:#003C82;color:white">
        <th style="padding:10px;text-align:left;width:40px">№</th>
        <th style="padding:10px;text-align:left">Бренд</th>
        <th style="padding:10px;text-align:left">Наименование</th>
        <th style="padding:10px;text-align:left">Цена</th>
      </tr>
    </thead>
    <tbody>${itemsHtml}</tbody>
  </table>

  <p style="color:#666;font-size:12px">
    Цены не являются публичной офертой. Для получения актуальных цен свяжитесь с менеджером.<br/>
    АКВАТЕРМ · info@aquatherm-ural.ru · +7 (343) 000-00-00
  </p>
</body>
</html>`

  if (deliveryMethod === 'download') {
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `attachment; filename="KP-AQUATHERM-${Date.now()}.html"`,
      },
    })
  }

  if (deliveryMethod === 'email') {
    try {
      const smtpHost = process.env['SMTP_HOST']
      const smtpUser = process.env['SMTP_USER']
      const smtpPass = process.env['SMTP_PASS']
      const mailTo = process.env['MAIL_TO']

      if (smtpHost && smtpUser && smtpPass) {
        const { createTransport } = await import('nodemailer')
        const transporter = createTransport({
          host: smtpHost,
          port: parseInt(process.env['SMTP_PORT'] ?? '465'),
          secure: true,
          auth: { user: smtpUser, pass: smtpPass },
        })

        await transporter.sendMail({
          from: `"АКВАТЕРМ" <${smtpUser}>`,
          to: contact.email,
          bcc: mailTo,
          subject: 'Коммерческое предложение АКВАТЕРМ',
          html: htmlContent,
        })
      }
    } catch (err) {
      console.error('Email send error:', err)
    }
  }

  if (deliveryMethod === 'telegram') {
    const token = process.env['TELEGRAM_BOT_TOKEN']
    const chatId = process.env['TELEGRAM_CHAT_ID']
    if (token && chatId) {
      const text = `📄 *Запрос КП*\n👤 ${contact.name}\n📞 ${contact.phone}\n📧 ${contact.email}\n\n${items.map((i) => `• ${i.brand} ${i.name}`).join('\n')}`
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
      }).catch(() => {})
    }
  }

  return NextResponse.json({ message: 'OK' })
}
