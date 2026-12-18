// Tiny Upstash Redis REST helper (no dependencies).
// Env: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN  (create a free DB at upstash.com, or add it via Vercel's Marketplace)
const URL_ = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

export const storeConfigured = () => Boolean(URL_ && TOKEN);

export async function redis(...command) {
  const res = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const { result, error } = await res.json();
  if (error) throw new Error(error);
  return result;
}

export const PAID_SET = 'mtl:c2:paid_refs';      // set of verified tx_refs (idempotency + slot count)
export const CUSTOMERS = 'mtl:c2:customers';     // hash: tx_ref -> JSON customer record
