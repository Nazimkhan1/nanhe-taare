// Creates the Nanhe Taare Plus products and prices in Paddle Billing (plan: MY-PLANS/kids-app/KIDS-APP-PLAN.md §10.4, §15).
//
//   node scripts/paddle-setup.mjs                      → dry run: prints what would be created, sends nothing
//   PADDLE_API_KEY=... node scripts/paddle-setup.mjs --sandbox --go   → creates them in the Sandbox account (test, no real money)
//   PADDLE_API_KEY=... node scripts/paddle-setup.mjs --live --go      → creates them in the Live account
//
// The API key comes from Paddle → Developer tools → Authentication. Never commit it.
// Safe to run twice: a product whose name already exists is skipped.
//
// Prices (tiers decided by the user on 2 Dec 2026): A = base price (every country not listed), B and C = country overrides.
// Amounts are in the smallest unit (cents / paise).

const TIER_B = ['MY', 'ZA', 'MU', 'FJ', 'TT', 'GY', 'OM', 'BH'];
const TIER_C_USD = ['BD', 'NP', 'PK', 'LK'];

const PLANS = [
  { name: 'Nanhe Taare Plus — Monthly', desc: 'Everything in Nanhe Taare for one child, billed monthly. 7-day free trial.', cycle: 'month', A: '399', B: '199', C: '99', IN: '4900' },
  { name: 'Nanhe Taare Plus — Yearly', desc: 'Everything in Nanhe Taare for one child, billed yearly. 7-day free trial.', cycle: 'year', A: '2999', B: '1499', C: '399', IN: '29900' },
  { name: 'Nanhe Taare Plus — Family', desc: 'Everything in Nanhe Taare for up to 4 children, billed yearly. 7-day free trial.', cycle: 'year', A: '3999', B: '1999', C: '499', IN: '39900' },
];

const args = new Set(process.argv.slice(2));
const go = args.has('--go');
const base = args.has('--live') ? 'https://api.paddle.com' : 'https://sandbox-api.paddle.com';
const key = process.env.PADDLE_API_KEY;
if (go && !key) { console.error('Set PADDLE_API_KEY first.'); process.exit(1); }
if (go && !args.has('--live') && !args.has('--sandbox')) { console.error('Say --sandbox or --live.'); process.exit(1); }

const api = async (method, path, body) => {
  const r = await fetch(base + path, { method, headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path} → ${r.status} ${JSON.stringify(j.error || j)}`);
  return j.data;
};

const priceBody = (p, productId) => ({
  product_id: productId,
  description: `${p.name} (tiers A/B/C)`,
  name: p.cycle === 'month' ? 'Monthly' : 'Yearly',
  unit_price: { amount: p.A, currency_code: 'USD' },
  billing_cycle: { interval: p.cycle, frequency: 1 },
  trial_period: { interval: 'day', frequency: 7 },
  quantity: { minimum: 1, maximum: 1 },
  unit_price_overrides: [
    { country_codes: TIER_B, unit_price: { amount: p.B, currency_code: 'USD' } },
    { country_codes: TIER_C_USD, unit_price: { amount: p.C, currency_code: 'USD' } },
    { country_codes: ['IN'], unit_price: { amount: p.IN, currency_code: 'INR' } },
  ],
  custom_data: { app: 'nanhe-taare' },
});

const existing = go ? await api('GET', '/products?status=active&per_page=200') : [];
const out = {};
for (const p of PLANS) {
  if (!go) { console.log(`[dry run] product "${p.name}" + price`, JSON.stringify(priceBody(p, 'pro_…'))); continue; }
  if (existing.some((x) => x.name === p.name)) { console.log(`skip (exists): ${p.name}`); continue; }
  const prod = await api('POST', '/products', { name: p.name, description: p.desc, tax_category: 'standard', image_url: 'https://nanhe-taare.nextgrade.in/icons/icon-512.png', custom_data: { app: 'nanhe-taare' } });
  const price = await api('POST', '/prices', priceBody(p, prod.id));
  out[p.cycle === 'month' ? 'monthly' : p.name.includes('Family') ? 'family' : 'yearly'] = price.id;
  console.log(`created: ${p.name} → ${prod.id} / ${price.id}`);
}
if (go) console.log('\nPrice ids for the app (public, safe to commit):', JSON.stringify(out, null, 2));
