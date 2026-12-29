import { Pool } from 'pg';
import { config } from './config';

export const pool = config.databaseUrl
  ? new Pool({
      connectionString: config.databaseUrl,
      ssl: config.databaseUrl.includes('localhost') || config.databaseUrl.includes('127.0.0.1')
        ? undefined
        : { rejectUnauthorized: false },
    })
  : null;

export async function databaseStatus(): Promise<'connected' | 'unreachable' | 'not-configured'> {
  if (!pool) return 'not-configured';
  try {
    await pool.query('select 1');
    return 'connected';
  } catch {
    return 'unreachable';
  }
}
