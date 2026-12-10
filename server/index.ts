import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express, { type Request, type Response, type NextFunction } from 'express'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '..', 'dist')
const isProd = process.env.NODE_ENV === 'production'
const PORT = Number(process.env.PORT) || 3001
const CANONICAL_HOST = process.env.CANONICAL_HOST || 'davidtobar.cl'

const app = express()
// Railway sits in front of the app as a reverse proxy (and terminates TLS).
app.set('trust proxy', 1)
app.disable('x-powered-by')

// Force HTTPS and the apex domain in production (www → davidtobar.cl).
app.use((req: Request, res: Response, next: NextFunction) => {
  if (!isProd || req.path === '/healthz') return next()
  const host = req.hostname
  const proto = req.get('x-forwarded-proto')
  if (host === `www.${CANONICAL_HOST}` || (host === CANONICAL_HOST && proto === 'http')) {
    return res.redirect(301, `https://${CANONICAL_HOST}${req.originalUrl}`)
  }
  next()
})

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'blob:'],
        fontSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: isProd ? [] : null,
      },
    },
    strictTransportSecurity: isProd ? { maxAge: 31536000, includeSubDomains: true } : false,
  }),
)

app.get('/healthz', (_req, res) => {
  res.json({ ok: true })
})

// ---------- Contact form ----------

const transporter =
  process.env.SMTP_USER && process.env.SMTP_PASS
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
    : null

if (!transporter) console.warn('[contact] SMTP_USER/SMTP_PASS not set — contact form will return 503.')

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again later.' },
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!)
}

app.post('/api/contact', express.json({ limit: '20kb' }), contactLimiter, async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>
  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()

  // Honeypot filled → silently accept and drop.
  if (body.website) return res.json({ ok: true })

  if (!name || name.length > 100) return res.status(400).json({ error: 'Please enter your name.' })
  if (!EMAIL_RE.test(email) || email.length > 200) return res.status(400).json({ error: 'Please enter a valid email.' })
  if (message.length < 10 || message.length > 5000)
    return res.status(400).json({ error: 'Message must be between 10 and 5000 characters.' })

  if (!transporter) return res.status(503).json({ error: 'Contact form is not configured yet. Please email me directly.' })

  try {
    await transporter.sendMail({
      from: `"davidtobar.cl" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      replyTo: { name: name.replace(/[\r\n"]/g, ''), address: email },
      subject: `[davidtobar.cl] Message from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('[contact] send failed:', err)
    res.status(502).json({ error: 'Could not send the message. Please try again later.' })
  }
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// ---------- Static site ----------

app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), { immutable: true, maxAge: '1y' }),
)
// index.html must always be revalidated so new deploys show up immediately.
app.use(express.static(distDir, { index: false, maxAge: '1h' }))
app.get('/{*splat}', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache')
  res.sendFile('index.html', { root: distDir })
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
