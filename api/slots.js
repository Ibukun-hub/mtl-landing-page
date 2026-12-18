import { redis, storeConfigured, PAID_SET } from './_store.js';

const TOTAL = 100;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=5, stale-while-revalidate=15');
  if (!storeConfigured()) return res.status(503).json({ error: 'not_configured' });
  try {
    const taken = Number(await redis('SCARD', PAID_SET)) || 0;
    return res.status(200).json({ total: TOTAL, taken, remaining: Math.max(0, TOTAL - taken) });
  } catch {
    return res.status(502).json({ error: 'store_unavailable' });
  }
}
