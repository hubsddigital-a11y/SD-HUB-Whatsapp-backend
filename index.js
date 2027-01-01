const express = require('express');
const rateLimit = require('express-rate-limit');
const pino = require('pino');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://ptm8en1xgi.apps.bot-hosting.cloud';
const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

app.use(express.json());

// Bot-Hosting UI එකෙන් එන requests වලට පමණක් CORS allow කරන්න
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed' });
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, service: 'SD-HUB-Whatsapp-backend' });
});

// TODO: @whiskeysockets/baileys (6.7.12) pairing + session isolation logic මෙතනට එකතු කරන්න
app.post('/api/pair', (req, res) => {
  res.status(501).json({
    ok: false,
    error: 'Baileys pairing handler is ready to be wired on this host.',
  });
});

app.listen(PORT, '0.0.0.0', () => {
  logger.info(`Backend listening on port ${PORT}`);
});
