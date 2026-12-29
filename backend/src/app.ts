import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import { z } from 'zod';
import { config } from './config';
import { databaseStatus } from './db';
import { EXAM_BLUEPRINT, UNITS } from './data/catalog';

const app = express();

app.use(
  cors({
    origin: config.clientOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => {
  res.json({
    service: 'magizh-sslc-english-api',
    version: '0.1.0',
    docs: ['/api/health', '/api/meta', '/api/units'],
  });
});

app.get('/api/health', async (_req, res) => {
  res.json({
    status: 'ok',
    service: 'magizh-sslc-english-api',
    database: await databaseStatus(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/meta', (_req, res) => {
  res.json({
    app: 'Magizh English',
    batch: 'SSLC 2027',
    standard: 10,
    subject: 'English',
    board: 'Tamil Nadu State Board',
    units: UNITS.length,
    examBlueprint: EXAM_BLUEPRINT,
    totalMarks: 100,
  });
});

app.get('/api/units', (_req, res) => {
  res.json({ units: UNITS });
});

app.get('/api/units/:id', (req, res) => {
  const id = Number(req.params.id);
  const unit = UNITS.find((item) => item.id === id);
  if (!unit) {
    res.status(404).json({ error: 'Unit not found' });
    return;
  }
  res.json({ unit });
});

const googleAuthSchema = z.object({
  idToken: z.string().min(10),
});

app.post('/api/auth/google', async (req, res, next) => {
  try {
    if (!config.googleClientId) {
      res.status(503).json({ error: 'Google OAuth is not configured on the server' });
      return;
    }
    const parsed = googleAuthSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'A valid Google idToken is required', details: parsed.error.flatten() });
      return;
    }
    const client = new OAuth2Client(config.googleClientId);
    const ticket = await client.verifyIdToken({
      idToken: parsed.data.idToken,
      audience: config.googleClientId,
    });
    const payload = ticket.getPayload();
    if (!payload?.email) {
      res.status(401).json({ error: 'Google account could not be verified' });
      return;
    }
    res.json({
      user: {
        googleId: payload.sub,
        email: payload.email,
        name: payload.name ?? 'SSLC Student',
        picture: payload.picture ?? null,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[api-error]', error);
  const message = error instanceof Error ? error.message : 'Internal server error';
  res.status(500).json({ error: message });
});

export default app;
