import { useState } from "react";

const BRAND = {
  red: "#E03B2F",
  charcoal: "#1C1C2E",
  white: "#FFFFFF",
  gray0: "#f8f8fa",
  gray1: "#f0f0f4",
  gray2: "#e4e4ec",
  gray3: "#c8c8d8",
  gray4: "#8e8ea8",
  gray5: "#4a4a6a",
};

const SELLERS = [
  {
    id: 1,
    brand: "VeriNatural",
    company: "Veri Group Sdn Bhd",
    category: "Health Supplements",
    country: "Malaysia",
    city: "Kuala Lumpur",
    score: 86,
    badge: "GCC-Ready",
    products: ["Halal Immune Booster", "Collagen Peptide Complex", "ProBiotic Shield"],
    moq: "500 units",
    incoterm: "CIF Dubai",
    halal: true,
    arabic: true,
    certifications: ["JAKIM", "GMP", "MeSTI"],
    channels: ["LuLu", "Carrefour", "Noon"],
    img: "VN",
    color: "#1d9e75",
    desc: "Premium halal health supplements formulated for GCC climate and lifestyle. All products Arabic-labelled and shelf-ready.",
    contact: "saifullah@verinatural.com",
  },
  {
    id: 2,
    brand: "Dr Anne Skincare",
    company: "DASC International Sdn Bhd",
    category: "Cosmetics",
    country: "Malaysia",
    city: "Shah Alam",
    score: 72,
    badge: "Near Ready",
    products: ["Advanced Metabiotic Micro Essence", "Brightening Serum", "Hydra Repair Moisturiser"],
    moq: "300 units",
    incoterm: "FOB Port Klang",
    halal: true,
    arabic: false,
    certifications: ["JAKIM", "ISO 22716"],
    channels: ["Spinneys", "Choithrams", "Noon"],
    img: "DA",
    color: "#d85a30",
    desc: "Clinically-tested halal skincare anchored by microbiome science. Flagship Metabiotic Essence targets Gulf humidity skin concerns.",
    contact: "dr.anne@dasc.com.my",
  },
  {
    id: 3,
    brand: "Pikalula",
    company: "Pikalula Sdn Bhd",
    category: "FMCG",
    country: "Malaysia",
    city: "Petaling Jaya",
    score: 58,
    badge: "Preparation Needed",
    products: ["Eco Baby Wipes", "Bamboo Nappy Inserts", "Natural Baby Wash"],
    moq: "1000 units",
    incoterm: "EXW",
    halal: true,
    arabic: false,
    certifications: ["JAKIM", "ECO Cert"],
    channels: ["Carrefour", "Babyshop"],
    img: "PK",
    color: "#7f77dd",
    desc: "Eco-conscious baby care brand using bamboo and plant-based formulations. Strong sustainability narrative for UAE's green-conscious segment.",
    contact: "afiqah@pikalula.com",
  },
  {
    id: 4,
    brand: "Cosry",
    company: "Cosry Fashion Sdn Bhd",
    category: "Fashion",
    country: "Malaysia",
    city: "Kuala Lumpur",
    score: 65,
    badge: "Near Ready",
    products: ["Luxury Abaya Collection", "Premium Scarves", "Occasion Modest Wear"],
    moq: "50 pieces",
    incoterm: "CIF Dubai",
    halal: false,
    arabic: false,
    certifications: ["SIRIM"],
    channels: ["Boutique", "Online"],
    img: "CR",
    color: "#534ab7",
    desc: "Luxury modest fashion bridging Malaysian craftsmanship with Gulf aesthetics. Positioned at the premium segment of the UAE modest fashion market.",
    contact: "arif@cosry.com.my",
  },
  {
    id: 5,
    brand: "Healez Beauty",
    company: "Healez Sdn Bhd",
    category: "Cosmetics",
    country: "Malaysia",
    city: "Subang Jaya",
    score: 70,
    badge: "Near Ready",
    products: ["Halal BB Cream", "Mineral Foundation", "Natural Lip Collection"],
    moq: "500 units",
    incoterm: "FOB",
    halal: true,
    arabic: true,
    certifications: ["JAKIM", "Halal EU"],
    channels: ["LuLu", "Noon", "Talabat"],
    img: "HB",
    color: "#d4537e",
    desc: "Halal-certified colour cosmetics with clean ingredient formulation. Dual Arabic and English packaging ready for UAE shelf placement.",
    contact: "madam.ain@healez.com",
  },
  {
    id: 6,
    brand: "Hani Nazeera Design",
    company: "HND Creative Sdn Bhd",
    category: "Fashion",
    country: "Malaysia",
    city: "Kuala Lumpur",
    score: 61,
    badge: "Near Ready",
    products: ["Heritage Batik Scarves", "Artisan Silk Modest Wear", "Bespoke Occasion Pieces"],
    moq: "30 pieces",
    incoterm: "EXW",
    halal: false,
    arabic: false,
    certifications: ["Malaysian Craft"],
    channels: ["Boutique", "Gallery", "Online"],
    img: "HN",
    color: "#185fa5",
    desc: "Heritage modest fashion rooted in Malaysian batik and silk artisan tradition. Positioned as cultural luxury for the GCC collector market.",
    contact: "hani@hnidesign.com",
  },
];

const CATS = ["All Categories", "FMCG", "Health Supplements", "Cosmetics", "Fashion"];
const BADGES = ["All Statuses", "GCC-Ready", "Near Ready", "Preparation Needed"];
const BADGE_COLOR = {
  "GCC-Ready": "#16a34a",
  "Near Ready": "#d97706",
  "Preparation Needed": "#E03B2F",
};

const S = {
  app: { fontFamily: "'Segoe UI', Arial, sans-serif", background: BRAND.gray0, minHeight: "100vh", color: BRAND.charcoal, fontSize: 14 },
  header: { background: BRAND.charcoal, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `3px solid ${BRAND.red}` },
  logoMark: { width: 36, height: 36, background: BRAND.red, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 17, color: "#fff" },
  logoText: { color: "#fff", fontSize: 20, fontWeight: 700, letterSpacing: "0.02em" },
  logoSub: { color: BRAND.gray4, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" },
  tab: (active) => ({
    padding: "13px 20px", fontSize: 12, fontWeight: active ? 700 : 500,
    color: active ? BRAND.red : BRAND.gray4, background: "none", border: "none",
    borderBottom: active ? `3px solid ${BRAND.red}` : "3px solid transparent",
    cursor: "pointer", letterSpacing: "0.05em", textTransform: "uppercase",
  }),
  card: { background: "#fff", borderRadius: 14, border: `1px solid ${BRAND.gray2}`, overflow: "hidden", cursor: "pointer", boxShadow: "0 2px 12px rgba(28,28,46,.07)" },
  btn: (primary) => ({
    padding: "10px 18px", borderRadius: 8, border: primary ? "none" : `1.5px solid ${BRAND.gray2}`,
    background: primary ? BRAND.red : "#fff", color: primary ? "#fff" : BRAND.charcoal,
    fontWeight: 700, fontSize: 13, cursor: "pointer",
  }),
  input: { width: "100%", padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${BRAND.gray2}`, fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none" },
  label: { display: "block", fontSize: 11, fontWeight: 700, color: BRAND.gray5, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 5, marginTop: 14 },
  pill: (color) => ({ display: "inline-block", background: `${color}18`, color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, border: `1px solid ${color}33` }),
};

export default function App() {
  const [tab, setTab] = useState("marketplace");
  const [cat, setCat] = useState("All Categories");
  const [badge, setBadge] = useState("All Statuses");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [selected, setSelected] = useState(null);
  const [enquiry, setEnquiry] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  const filtered = SELLERS.filter((s) => {
    const q = search.toLowerCase();
    const matchQ = !q || s.brand.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.products.some((p) => p.toLowerCase().includes(q));
    const matchCat = cat === "All Categories" || s.category === cat;
    const matchBadge = badge === "All Statuses" || s.badge === badge;
    return matchQ && matchCat && matchBadge;
  });

  return (
    <div style={S.app}>
      {/* HEADER */}
      <div style={S.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={S.logoMark}>P</div>
          <div>
            <div style={S.logoText}>pathtovia</div>
            <div style={S.logoSub}>SEA × GCC Marketplace</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ background: "#16a34a22", color: "#16a34a", fontSize: 11, fontWeight: 700, padding: "5px 12px", borderRadius: 20, border: "1px solid #16a34a44" }}>
            ✓ {SELLERS.length} Verified Brands
          </div>
          <button style={{ ...S.btn(true), fontSize: 12, padding: "8px 18px" }} onClick={() => setTab("sellers")}>
            List Your Brand
          </button>
        </div>
      </div>

      {/* NAV */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${BRAND.gray2}`, padding: "0 28px", display: "flex" }}>
        {[["marketplace", "Browse Marketplace"], ["buyers", "For Buyers"], ["sellers", "For Sellers"]].map(([id, label]) => (
          <button key={id} style={S.tab(tab === id)} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {/* PAGES */}
      {tab === "marketplace" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 20px" }}>
          {/* Hero */}
          <div style={{ background: BRAND.charcoal, borderRadius: 14, padding: "28px 32px", marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ color: "#fff", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Verified SEA brands. GCC-ready.</div>
              <div style={{ color: BRAND.gray4, fontSize: 14, lineHeight: 1.65 }}>Every brand listed has been assessed by Pathtovia's 19-year GCC framework. Browse, shortlist, and connect — straight to decision-makers.</div>
            </div>
            <div style={{ display: "flex", gap: 28 }}>
              {[["6", "Brands"], ["3", "Categories"], ["86%", "Top Score"], ["AED 0", "Broker Fee"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ color: BRAND.red, fontSize: 24, fontWeight: 900 }}>{n}</div>
                  <div style={{ color: BRAND.gray4, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <input style={{ ...S.input, flex: 1, minWidth: 200 }} placeholder="Search brands, products, categories..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select style={{ padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${BRAND.gray2}`, fontSize: 13, background: "#fff", cursor: "pointer" }} value={cat} onChange={(e) => setCat(e.target.value)}>
              {CATS.map((o) => <option key={o}>{o}</option>)}
            </select>
            <select style={{ padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${BRAND.gray2}`, fontSize: 13, background: "#fff", cursor: "pointer" }} value={badge} onChange={(e) => setBadge(e.target.value)}>
              {BADGES.map((o) => <option key={o}>{o}</option>)}
            </select>
            <button style={{ ...S.btn(false), fontSize: 13 }} onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}>
              {viewMode === "grid" ? "≡ List" : "⊞ Grid"}
            </button>
          </div>

          <div style={{ fontSize: 12, color: BRAND.gray4, marginBottom: 16, fontWeight: 500 }}>Showing {filtered.length} of {SELLERS.length} verified brands</div>

          {/* Grid */}
          {viewMode === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
              {filtered.map((s) => <SellerCard key={s.id} s={s} onView={() => setSelected(s)} onEnquire={() => { setEnquiry(s); setSubmitted(false); }} />)}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((s) => <SellerRow key={s.id} s={s} onEnquire={() => { setEnquiry(s); setSubmitted(false); }} />)}
            </div>
          )}
        </div>
      )}

      {tab === "buyers" && <BuyersPage />}
      {tab === "sellers" && <SellersPage />}

      {/* MODALS */}
      {selected && (
        <ProfileModal s={selected} onClose={() => setSelected(null)} onEnquire={() => { setSelected(null); setEnquiry(selected); setSubmitted(false); }} />
      )}
      {enquiry && (
        <EnquiryModal s={enquiry} submitted={submitted} form={form} setForm={setForm} onSubmit={() => setSubmitted(true)} onClose={() => { setEnquiry(null); setSubmitted(false); }} />
      )}
    </div>
  );
}

function SellerCard({ s, onView, onEnquire }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ ...S.card, boxShadow: hover ? "0 6px 24px rgba(28,28,46,.14)" : "0 2px 12px rgba(28,28,46,.07)", transition: "box-shadow .15s" }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ background: `${s.color}16`, borderBottom: `1px solid ${s.color}20`, padding: "18px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: s.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 17, flexShrink: 0 }}>{s.img}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{s.brand}</div>
          <div style={{ fontSize: 12, color: BRAND.gray4, marginTop: 2 }}>{s.category} · {s.city}</div>
        </div>
        <div style={{ textAlign: "center", background: "#fff", borderRadius: 8, padding: "6px 10px", border: `1px solid ${BRAND.gray2}` }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: BADGE_COLOR[s.badge] }}>{s.score}</div>
          <div style={{ fontSize: 9, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em" }}>Score</div>
        </div>
      </div>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ ...S.pill(BADGE_COLOR[s.badge]), marginBottom: 10 }}>{s.badge}</div>
        <div style={{ fontSize: 13, color: BRAND.gray5, lineHeight: 1.6, marginBottom: 12 }}>{s.desc.slice(0, 100)}...</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
          {s.products.slice(0, 2).map((p) => <span key={p} style={{ background: BRAND.gray1, color: BRAND.gray5, fontSize: 11, padding: "3px 9px", borderRadius: 20 }}>{p}</span>)}
          {s.products.length > 2 && <span style={{ background: BRAND.gray1, color: BRAND.gray4, fontSize: 11, padding: "3px 9px", borderRadius: 20 }}>+{s.products.length - 2} more</span>}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
          {s.halal && <span style={{ background: "#16a34a18", color: "#16a34a", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, border: "1px solid #16a34a22" }}>HALAL</span>}
          {s.arabic && <span style={{ background: "#2563eb18", color: "#2563eb", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, border: "1px solid #2563eb22" }}>عربي READY</span>}
          {s.certifications.slice(0, 2).map((c) => <span key={c} style={{ background: BRAND.gray1, color: BRAND.gray5, fontSize: 10, padding: "2px 8px", borderRadius: 4 }}>{c}</span>)}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ ...S.btn(false), flex: 1 }} onClick={onView}>View Profile</button>
          <button style={{ ...S.btn(true), flex: 1 }} onClick={onEnquire}>Request Samples</button>
        </div>
      </div>
    </div>
  );
}

function SellerRow({ s, onEnquire }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ background: hover ? BRAND.gray0 : "#fff", borderRadius: 12, border: `1px solid ${BRAND.gray2}`, padding: "14px 20px", display: "flex", alignItems: "center", gap: 14, transition: "background .12s" }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: s.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{s.img}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>{s.brand}</span>
          <span style={S.pill(BADGE_COLOR[s.badge])}>{s.badge}</span>
        </div>
        <div style={{ fontSize: 12, color: BRAND.gray4 }}>{s.category} · {s.city} · MOQ {s.moq}</div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 900, color: BADGE_COLOR[s.badge], minWidth: 40, textAlign: "center" }}>{s.score}</div>
      <button style={{ ...S.btn(true), whiteSpace: "nowrap" }} onClick={onEnquire}>Enquire →</button>
    </div>
  );
}

function ProfileModal({ s, onClose, onEnquire }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 620, maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ background: `${s.color}16`, borderBottom: `1px solid ${s.color}20`, padding: "22px 28px", display: "flex", gap: 14, alignItems: "center", position: "relative" }}>
          <div style={{ width: 54, height: 54, borderRadius: 13, background: s.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20, flexShrink: 0 }}>{s.img}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{s.brand}</div>
            <div style={{ color: BRAND.gray4, fontSize: 13 }}>{s.company} · {s.city}</div>
          </div>
          <div style={{ background: "#fff", borderRadius: 10, padding: "8px 14px", textAlign: "center", border: `1px solid ${BRAND.gray2}` }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: BADGE_COLOR[s.badge] }}>{s.score}</div>
            <div style={{ fontSize: 10, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em" }}>GCC Score</div>
          </div>
          <button style={{ position: "absolute", top: 14, right: 18, background: "none", border: "none", fontSize: 24, cursor: "pointer", color: BRAND.gray4, lineHeight: 1 }} onClick={onClose}>×</button>
        </div>
        <div style={{ padding: "24px 28px" }}>
          <div style={{ ...S.pill(BADGE_COLOR[s.badge]), marginBottom: 14 }}>{s.badge}</div>
          <p style={{ fontSize: 14, color: BRAND.gray5, lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[["Category", s.category], ["Location", `${s.city}, Malaysia`], ["MOQ", s.moq], ["Incoterm", s.incoterm], ["Halal Cert", s.halal ? "JAKIM Certified" : "Not applicable"], ["Arabic Label", s.arabic ? "Ready" : "Requires update"]].map(([k, v]) => (
              <div key={k} style={{ background: BRAND.gray0, borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ fontSize: 10, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Product Range</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {s.products.map((p) => <span key={p} style={{ background: BRAND.gray1, color: BRAND.charcoal, fontSize: 13, padding: "5px 12px", borderRadius: 20 }}>{p}</span>)}
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Target UAE Channels</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {s.channels.map((c) => <span key={c} style={{ background: `${BRAND.red}18`, color: BRAND.red, fontSize: 13, padding: "5px 12px", borderRadius: 20, fontWeight: 600, border: `1px solid ${BRAND.red}22` }}>{c}</span>)}
            </div>
          </div>
          <div style={{ background: BRAND.charcoal, borderRadius: 10, padding: "14px 18px", marginBottom: 20 }}>
            <div style={{ color: "#fff", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>Pathtovia Verified</div>
            <div style={{ color: BRAND.gray4, fontSize: 13, lineHeight: 1.6 }}>This brand has been assessed by Pathtovia's 19-year GCC market entry framework. Score reflects compliance, commercial, and brand readiness for UAE shelf placement.</div>
          </div>
          <button style={{ ...S.btn(true), width: "100%", padding: 13, fontSize: 15 }} onClick={onEnquire}>Request Sample / Send Enquiry →</button>
        </div>
      </div>
    </div>
  );
}

function EnquiryModal({ s, submitted, form, setForm, onSubmit, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.55)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 480, padding: 28 }}>
        {submitted ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>✓</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Enquiry sent</div>
            <div style={{ color: BRAND.gray4, fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>Pathtovia will connect you with {s.brand} within 48 hours. All buyer connections are managed by our Dubai team.</div>
            <button style={{ ...S.btn(false), padding: "11px 28px" }} onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Enquire about {s.brand}</div>
            <div style={{ color: BRAND.gray4, fontSize: 13, marginBottom: 4 }}>Pathtovia will forward your enquiry and facilitate the introduction.</div>
            {[["name", "Your Name", "e.g. Ahmed Al Rashidi", "text"], ["company", "Company / Outlet", "e.g. LuLu Hypermarket, Dubai", "text"], ["email", "Email", "your@email.com", "email"]].map(([key, label, ph]) => (
              <div key={key}>
                <label style={S.label}>{label}</label>
                <input style={S.input} type="text" placeholder={ph} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              </div>
            ))}
            <label style={S.label}>What are you looking for?</label>
            <textarea style={{ ...S.input, minHeight: 80, resize: "vertical" }} placeholder="e.g. Interested in 3 SKUs for trial order — Carrefour UAE listing" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <div style={{ background: BRAND.gray0, borderRadius: 8, padding: 12, margin: "14px 0", fontSize: 12, color: BRAND.gray4, lineHeight: 1.6 }}>Pathtovia facilitates all introductions. Buyer contact details are shared only after mutual confirmation.</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ ...S.btn(false), flex: 1 }} onClick={onClose}>Cancel</button>
              <button style={{ ...S.btn(true), flex: 2, padding: 12, fontSize: 14 }} onClick={onSubmit}>Send Enquiry →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function BuyersPage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Built for GCC buyers</h1>
      <p style={{ color: BRAND.gray4, fontSize: 15, marginBottom: 32, lineHeight: 1.65 }}>Stop receiving cold pitches from brands with no GCC understanding. Every Pathtovia-listed brand has been assessed for halal compliance, Arabic labelling, pricing architecture, and UAE market readiness — before you ever see their profile.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
        {[["🔍", "Pre-Screened Only", "Every brand listed has passed Pathtovia's 19-point GCC assessment. No time wasted on brands that aren't shelf-ready."], ["🤝", "Managed Introductions", "Pathtovia's Dubai team facilitates every connection. You deal with decision-makers, not intermediaries."], ["📋", "Sample Coordination", "We handle sample shipping, documentation, and MOQ negotiation on your behalf."], ["📊", "Category Intelligence", "Access Pathtovia's GCC Demand Signal reports — which SEA categories are gaining GCC shelf traction."]].map(([icon, title, desc]) => (
          <div key={title} style={{ background: "#fff", borderRadius: 12, border: `1px solid ${BRAND.gray2}`, padding: 22 }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{title}</div>
            <div style={{ fontSize: 13, color: BRAND.gray4, lineHeight: 1.6 }}>{desc}</div>
          </div>
        ))}
      </div>
      <div style={{ background: BRAND.charcoal, borderRadius: 14, padding: 28, textAlign: "center" }}>
        <div style={{ color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Register as a verified buyer</div>
        <div style={{ color: BRAND.gray4, fontSize: 14, marginBottom: 20 }}>Get early access to new listings before they're published. Free for qualified buyers.</div>
        <a href="mailto:pathtovia@gmail.com?subject=Buyer Registration — Pathtovia Marketplace" style={{ display: "inline-block", padding: "13px 32px", borderRadius: 9, background: BRAND.red, color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>Register Buyer Account →</a>
      </div>
    </div>
  );
}

function SellersPage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>List your brand. Reach GCC buyers.</h1>
      <p style={{ color: BRAND.gray4, fontSize: 15, marginBottom: 32, lineHeight: 1.65 }}>Pathtovia Marketplace is not a directory. It's a curated, compliance-gated platform where your GCC Readiness Score opens the door — and Pathtovia's Dubai relationships walk you through it.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 32 }}>
        {[["Starter", "RM 500/yr", "Basic listing profile, score badge, category search visibility.", "Get listed", false], ["Verified", "RM 1,500/yr", "Full profile, GCC-Ready badge, direct buyer enquiry channel, sample coordination.", "Most popular", true], ["Premium", "RM 3,500/yr", "Everything in Verified + priority placement, PERT badge, quarterly demand signal report.", "Unlock buyers", false]].map(([name, price, desc, cta, featured]) => (
          <div key={name} style={{ background: "#fff", borderRadius: 12, border: featured ? `2px solid ${BRAND.red}` : `1px solid ${BRAND.gray2}`, padding: 22, position: "relative" }}>
            {featured && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: BRAND.red, color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 12px", borderRadius: 20, whiteSpace: "nowrap" }}>Most Popular</div>}
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{name}</div>
            <div style={{ color: BRAND.red, fontSize: 22, fontWeight: 900, marginBottom: 8 }}>{price}</div>
            <div style={{ fontSize: 13, color: BRAND.gray4, lineHeight: 1.6, marginBottom: 16 }}>{desc}</div>
            <a href="mailto:pathtovia@gmail.com?subject=Marketplace Listing — ${name} Tier" style={{ display: "block", textAlign: "center", padding: "10px", borderRadius: 8, background: featured ? BRAND.red : "#fff", color: featured ? "#fff" : BRAND.charcoal, fontWeight: 700, fontSize: 13, border: featured ? "none" : `1.5px solid ${BRAND.gray2}`, textDecoration: "none" }}>{cta}</a>
          </div>
        ))}
      </div>
      <div style={{ background: "#fff", borderRadius: 14, border: `1px solid ${BRAND.gray2}`, padding: 28, marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.gray4, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 18 }}>How it works</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[["01", "Complete GCC Readiness Assessment", "10-question assessment generates your score and identifies gaps."], ["02", "Choose your listing tier", "Starter, Verified, or Premium depending on your readiness and budget."], ["03", "Pathtovia verifies your brand", "Our team reviews certifications, documents, and confirms your profile."], ["04", "Go live. Buyers find you.", "Your brand appears in search. Enquiries come through Pathtovia's managed channel."]].map(([n, t, d]) => (
            <div key={n} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: BRAND.red, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{n}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{t}</div>
                <div style={{ fontSize: 13, color: BRAND.gray4 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <a href="mailto:pathtovia@gmail.com?subject=I want to list my brand on the Pathtovia Marketplace" style={{ display: "block", textAlign: "center", padding: 14, borderRadius: 10, background: BRAND.charcoal, color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>Start your listing application →</a>
    </div>
  );
}
