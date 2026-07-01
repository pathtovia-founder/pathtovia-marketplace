# Pathtovia Marketplace
### SEA × GCC Trade Platform — MVP v1.0

---

## What This Is

A curated B2B marketplace connecting verified Southeast Asian brands with GCC buyers.
Built for Pathtovia — the consultancy that sits in the middle, facilitates every introduction,
and earns on listings, certifications, and advisory.

**Three tabs:**
- **Browse Marketplace** — Live seller directory with search, category/status filters, grid/list view, brand profiles, and buyer enquiry flow
- **For Buyers** — GCC buyer value proposition + registration CTA
- **For Sellers** — Three-tier listing pricing (Starter / Verified / Premium) + onboarding steps

---

## Deploy in 5 Minutes — Vercel (Recommended)

### Option A: GitHub + Vercel (Best)

1. Push this folder to a new GitHub repo
2. Go to **vercel.com** → New Project → Import your repo
3. Vercel auto-detects React — no config needed
4. Click Deploy
5. Go to **Settings → Domains** → add `marketplace.pathtovia.com` or `pathtovia.com`

### Option B: Vercel CLI (No GitHub needed)

```bash
npm install -g vercel
npm install
vercel
```
Follow the prompts. Done.

### Option C: Netlify drag-and-drop

```bash
npm install
npm run build
```
Drag the `/build` folder to **app.netlify.com**

---

## Run Locally

```bash
npm install
npm start
# Opens at http://localhost:3000
```

---

## Adding New Brands

Open `src/App.jsx` and find the `SELLERS` array at the top. Add a new object:

```javascript
{
  id: 7,
  brand: "Brand Name",
  company: "Company Sdn Bhd",
  category: "FMCG",          // FMCG | Health Supplements | Cosmetics | Fashion
  country: "Malaysia",
  city: "Kuala Lumpur",
  score: 75,                  // 0-100 GCC Readiness Score
  badge: "Near Ready",        // GCC-Ready | Near Ready | Preparation Needed
  products: ["Product 1", "Product 2", "Product 3"],
  moq: "500 units",
  incoterm: "CIF Dubai",
  halal: true,
  arabic: false,
  certifications: ["JAKIM", "GMP"],
  channels: ["LuLu", "Carrefour"],
  img: "BN",                  // 2-letter avatar initials
  color: "#1d9e75",           // Brand accent color (hex)
  desc: "Brand description for GCC buyers...",
  contact: "contact@brand.com",
}
```

Save the file → Vercel auto-deploys if connected to GitHub.

---

## Recommended Domain Setup

| Site | Domain | Deploy |
|---|---|---|
| Marketplace | `pathtovia.com` or `market.pathtovia.com` | This repo |
| GCC-Ready OS Tool | `ready.pathtovia.com` | pathtovia-gcc-ready-os repo |

Both can run as separate Vercel projects under the same domain — free.

---

## File Structure

```
pathtovia-marketplace/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx        ← All components, data, and logic
│   └── index.js       ← React entry point
├── vercel.json        ← Vercel deploy config
├── netlify.toml       ← Netlify deploy config (backup)
├── package.json
└── README.md
```

---

## Revenue Model (Built In)

| Layer | How | Status |
|---|---|---|
| Seller listing fees | RM 500–3,500/yr per brand | CTAs live → pathtovia@gmail.com |
| Buyer registration | Free for now, paid later | CTA live → pathtovia@gmail.com |
| Sample coordination | Managed by Pathtovia team | Via enquiry modal |
| Advisory upsell | Low-score brands → PERT programme | Manual follow-up |

---

## Contact

**Taj — Founder & CEO, Pathtovia**
pathtovia@gmail.com | +60 13-278 1670 | +971 04-558 2867
Dubai Production City, Galadari Building, 1F · Kuala Lumpur
