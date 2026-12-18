// Flutterwave webhook: the ONLY place a payment is trusted.
// Env (set in Vercel, never in client code):
//   FLW_SECRET_KEY   Flutterwave secret key (FLWSECK-...)
//   FLW_SECRET_HASH  the "secret hash" you set in Flutterwave Dashboard > Settings > Webhooks
// Register this URL in Flutterwave: https://<your-domain>/api/flutterwave-webhook
import { redis, storeConfigured, PAID_SET, CUSTOMERS } from './_store.js';

const TOTAL = 100;
const FEE = 17500;
const TX_PREFIX = 'MTL-C2';

// TODO: plug in your email/portal provisioning here (Resend, Brevo, your edu portal API, etc.)
async function sendPortalAccess(customer) {
  console.log('TODO sendPortalAccess', customer.email, customer.track);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  // 1. Is this really Flutterwave?
  const signature = req.headers['verif-hash'];
  if (!process.env.FLW_SECRET_HASH || signature !== process.env.FLW_SECRET_HASH) {
    return res.status(401).end();
  }
  if (!storeConfigured() || !process.env.FLW_SECRET_KEY) return res.status(500).end();

  const event = req.body || {};
  const data = event.data || {};
  const txRef = data.tx_ref;
  // Ignore anything that is not a finished charge for this cohort (still reply 200 so Flutterwave stops retrying).
  if (!txRef || typeof txRef !== 'string' || !txRef.startsWith(TX_PREFIX) || !data.id) {
    return res.status(200).json({ ignored: true });
  }

  try {
    // 2. Never trust the payload: ask Flutterwave directly.
    const vr = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(data.id)}/verify`, {
      headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` },
    });
    if (!vr.ok) return res.status(502).end(); // non-2xx => Flutterwave retries
    const v = (await vr.json()).data || {};

    const ok = v.status === 'successful' && v.currency === 'NGN' && Number(v.amount) >= FEE && v.tx_ref === txRef;
    if (!ok) return res.status(200).json({ ignored: 'not_a_valid_payment' });

    // 3. Idempotent: SADD returns 0 if we already processed this tx_ref.
    const added = await redis('SADD', PAID_SET, txRef);
    if (added === 0) return res.status(200).json({ duplicate: true });

    const position = Number(await redis('SCARD', PAID_SET));
    const customer = {
      txRef,
      flwId: v.id,
      name: v.customer?.name,
      email: v.customer?.email,
      phone: v.customer?.phone_number,
      track: v.meta?.track || data.meta?.track || null, // VERIFY the meta shape against a real test payload
      amount: v.amount,
      paidAt: v.created_at,
      position,
      overflow: position > TOTAL, // paid after slot 100: needs refund or waitlist decision
    };
    await redis('HSET', CUSTOMERS, txRef, JSON.stringify(customer));

    if (customer.overflow) {
      console.warn('OVERFLOW payment beyond slot 100, refund or waitlist needed', txRef);
    } else {
      await sendPortalAccess(customer);
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('webhook error', e);
    return res.status(500).end();
  }
}
