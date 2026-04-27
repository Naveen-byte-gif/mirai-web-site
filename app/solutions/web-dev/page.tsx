import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Website Development — Mirai Cloud IT Services",
  description:
    "Affordable, clean, and responsive website development for small businesses, startups, and individuals. Mobile-friendly, SEO-optimised, WhatsApp & Maps integration.",
  openGraph: {
    title: "Website Development — Mirai Cloud IT Services",
    description:
      "Build your online presence with a professional website from Mirai Cloud IT Services.",
  },
};

/* ── SVG illustrations ── */
const IllustrationHero = () => (
  <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 480 }}>
    {/* Browser frame */}
    <rect x="40" y="30" width="400" height="260" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
    <rect x="40" y="30" width="400" height="42" rx="14" fill="rgba(255,255,255,0.06)"/>
    <circle cx="70" cy="51" r="6" fill="#F87171" opacity=".8"/>
    <circle cx="90" cy="51" r="6" fill="#FBBF24" opacity=".8"/>
    <circle cx="110" cy="51" r="6" fill="#34D399" opacity=".8"/>
    <rect x="130" y="43" width="220" height="16" rx="8" fill="rgba(255,255,255,0.06)"/>
    {/* Content area */}
    <rect x="60" y="90" width="160" height="12" rx="6" fill="rgba(79,140,255,0.5)"/>
    <rect x="60" y="112" width="260" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
    <rect x="60" y="128" width="220" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
    <rect x="60" y="144" width="240" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
    <rect x="60" y="168" width="80" height="28" rx="8" fill="url(#g1)"/>
    <rect x="152" y="168" width="80" height="28" rx="8" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
    {/* Hero image placeholder */}
    <rect x="280" y="88" width="140" height="110" rx="10" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.3)" strokeWidth="1"/>
    <circle cx="350" cy="130" r="28" fill="rgba(79,140,255,0.2)"/>
    <path d="M338 130 L350 118 L362 130 L358 130 L358 142 L342 142 L342 130Z" fill="rgba(79,140,255,0.6)"/>
    {/* Cards row */}
    <rect x="60" y="212" width="100" height="58" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <rect x="170" y="212" width="100" height="58" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <rect x="280" y="212" width="100" height="58" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <circle cx="82" cy="228" r="8" fill="rgba(79,140,255,0.3)"/>
    <rect x="95" y="223" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
    <rect x="68" y="242" width="78" height="5" rx="2.5" fill="rgba(255,255,255,0.08)"/>
    <rect x="68" y="252" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.06)"/>
    <circle cx="192" cy="228" r="8" fill="rgba(139,92,246,0.3)"/>
    <rect x="205" y="223" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
    <rect x="178" y="242" width="78" height="5" rx="2.5" fill="rgba(255,255,255,0.08)"/>
    <rect x="178" y="252" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.06)"/>
    <circle cx="302" cy="228" r="8" fill="rgba(52,211,153,0.3)"/>
    <rect x="315" y="223" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)"/>
    <rect x="288" y="242" width="78" height="5" rx="2.5" fill="rgba(255,255,255,0.08)"/>
    <rect x="288" y="252" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.06)"/>
    {/* Floating badge */}
    <rect x="340" y="180" width="90" height="32" rx="10" fill="rgba(11,15,26,0.9)" stroke="rgba(79,140,255,0.4)" strokeWidth="1"/>
    <circle cx="358" cy="196" r="6" fill="rgba(52,211,153,0.6)"/>
    <rect x="370" y="191" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.4)"/>
    <rect x="370" y="199" width="35" height="4" rx="2" fill="rgba(255,255,255,0.2)"/>
    <defs>
      <linearGradient id="g1" x1="60" y1="168" x2="140" y2="196" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4F8CFF"/>
        <stop offset="1" stopColor="#8B5CF6"/>
      </linearGradient>
    </defs>
  </svg>
);

const IllustrationMobile = () => (
  <svg viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 80 }}>
    <rect x="10" y="5" width="100" height="190" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
    <rect x="20" y="20" width="80" height="130" rx="6" fill="rgba(79,140,255,0.08)"/>
    <rect x="28" y="30" width="64" height="8" rx="4" fill="rgba(79,140,255,0.4)"/>
    <rect x="28" y="46" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.15)"/>
    <rect x="28" y="56" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.1)"/>
    <rect x="28" y="72" width="64" height="40" rx="6" fill="rgba(139,92,246,0.15)"/>
    <rect x="28" y="120" width="28" height="20" rx="5" fill="rgba(79,140,255,0.3)"/>
    <rect x="62" y="120" width="28" height="20" rx="5" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
    <circle cx="60" cy="178" r="8" fill="rgba(255,255,255,0.1)"/>
  </svg>
);

const IllustrationSEO = () => (
  <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 200 }}>
    <circle cx="80" cy="70" r="45" fill="rgba(79,140,255,0.08)" stroke="rgba(79,140,255,0.3)" strokeWidth="1.5"/>
    <circle cx="80" cy="70" r="30" fill="rgba(79,140,255,0.06)" stroke="rgba(79,140,255,0.2)" strokeWidth="1"/>
    <circle cx="80" cy="70" r="14" fill="rgba(79,140,255,0.2)"/>
    <line x1="114" y1="104" x2="145" y2="135" stroke="rgba(79,140,255,0.6)" strokeWidth="5" strokeLinecap="round"/>
    <rect x="136" y="126" width="28" height="14" rx="7" fill="rgba(79,140,255,0.4)" transform="rotate(45 136 126)"/>
    <rect x="30" y="20" width="60" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
    <rect x="30" y="32" width="40" height="5" rx="2.5" fill="rgba(79,140,255,0.3)"/>
    <rect x="30" y="42" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.06)"/>
  </svg>
);

const IllustrationSchedule = () => (
  <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 240 }}>
    {/* Calendar */}
    <rect x="20" y="20" width="200" height="150" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <rect x="20" y="20" width="200" height="40" rx="12" fill="rgba(79,140,255,0.15)"/>
    <rect x="20" y="48" width="200" height="12" fill="rgba(79,140,255,0.15)"/>
    <text x="110" y="46" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="12" fontWeight="600">Development Schedule</text>
    {[0,1,2,3,4,5,6].map((d) => (
      <rect key={d} x={28 + d*27} y={72} width="20" height="6" rx="3" fill="rgba(255,255,255,0.08)"/>
    ))}
    {/* Week rows */}
    {[0,1,2,3].map((row) =>
      [0,1,2,3,4,5,6].map((col) => (
        <rect key={`${row}-${col}`} x={28 + col*27} y={88 + row*18} width="20" height="12" rx="3"
          fill={
            (row === 0 && col <= 1) ? "rgba(79,140,255,0.5)" :
            (row === 1 && col <= 3) ? "rgba(139,92,246,0.4)" :
            (row === 2 && col <= 5) ? "rgba(52,211,153,0.3)" :
            (row === 3 && col === 0) ? "rgba(248,113,113,0.5)" :
            "rgba(255,255,255,0.04)"
          }
        />
      ))
    )}
    <rect x="28" y="160" width="50" height="5" rx="2.5" fill="rgba(79,140,255,0.4)"/>
    <rect x="84" y="160" width="50" height="5" rx="2.5" fill="rgba(139,92,246,0.4)"/>
    <rect x="140" y="160" width="50" height="5" rx="2.5" fill="rgba(52,211,153,0.4)"/>
  </svg>
);

/* ── Data ── */
const offerings = [
  {
    icon: "phone",
    title: "Modern Responsive Design",
    description: "Mobile-friendly websites that look perfect on all devices with cutting-edge design principles.",
    color: "#4F8CFF",
    svg: <IllustrationMobile />,
  },
  {
    icon: "layout-text-window-reverse",
    title: "Up to 5 Pages",
    description: "Complete website with Home, About, Services, Products, and Contact pages professionally designed.",
    color: "#8B5CF6",
  },
  {
    icon: "brush",
    title: "Clean UI/UX Design",
    description: "Fast loading websites with intuitive user experience and modern design aesthetics.",
    color: "#34D399",
  },
  {
    icon: "search",
    title: "SEO-Friendly Structure",
    description: "Optimized for search engines to help you get found online and increase visibility.",
    color: "#F87171",
  },
  {
    icon: "whatsapp",
    title: "WhatsApp & Map Integration",
    description: "Connect with customers easily through WhatsApp chat and Google Maps integration.",
    color: "#34D399",
  },
  {
    icon: "envelope-check",
    title: "Contact Forms",
    description: "Professional contact forms with email notifications and spam protection.",
    color: "#4F8CFF",
  },
  {
    icon: "share",
    title: "Social Media Integration",
    description: "Connect all your social media profiles seamlessly to your website.",
    color: "#8B5CF6",
  },
  {
    icon: "tools",
    title: "Simple Maintenance Support",
    description: "Ongoing support to keep your website running smoothly with regular updates.",
    color: "#FBBF24",
  },
];

const whyUs = [
  {
    icon: "piggy-bank",
    title: "Affordable for Startups",
    description: "Budget-friendly solutions designed specifically for small businesses and startups without compromising on quality.",
    color: "#34D399",
  },
  {
    icon: "person-heart",
    title: "Friendly Developer",
    description: "Beginner-friendly developer who listens to your needs and explains everything clearly in simple terms.",
    color: "#4F8CFF",
  },
  {
    icon: "rocket-takeoff",
    title: "Quick Delivery",
    description: "Get your professional website online within 5–7 days from project start with regular updates.",
    color: "#8B5CF6",
  },
  {
    icon: "chat-heart",
    title: "Lifetime WhatsApp Support",
    description: "Ongoing support for minor issues and questions via WhatsApp whenever you need assistance.",
    color: "#F87171",
  },
];

const schedule = [
  { day: "Day 1", label: "Kickoff & Planning", desc: "We discuss your goals, gather content, and finalize the sitemap & design direction.", color: "#4F8CFF" },
  { day: "Day 2–3", label: "Design & Build", desc: "Homepage and inner pages are designed and developed with your branding.", color: "#8B5CF6" },
  { day: "Day 4–5", label: "Content & Integration", desc: "Content is added, SEO tags applied, WhatsApp, Maps & social links integrated.", color: "#34D399" },
  { day: "Day 6", label: "Review & Revisions", desc: "We share the preview link. You review and we apply your feedback.", color: "#FBBF24" },
  { day: "Day 7", label: "Go Live 🚀", desc: "Final checks, domain/hosting setup, and your website goes live!", color: "#F87171" },
];

const requirements = [
  { icon: "file-text", label: "Business Name & Logo", desc: "Your brand name, logo file (PNG/SVG), and brand colors if any." },
  { icon: "image", label: "Photos & Media", desc: "Any photos of your shop, team, products, or services you want to showcase." },
  { icon: "card-text", label: "Business Description", desc: "A short write-up about what you do, your services/products, and your story." },
  { icon: "geo-alt", label: "Contact Details", desc: "Address, WhatsApp number, email ID, and social media profile links." },
  { icon: "palette2", label: "Design Preferences", desc: "Any website reference links you like for design inspiration (optional)." },
];

export default function WebDevPage() {
  return (
    <>
      {/* ── Hero ── */}
      <Hero
        eyebrow="Website Development"
        title="Build Your Online Presence with a"
        highlight="Professional Website"
        description="Affordable, clean, and responsive websites for small businesses, startups, and individuals. Beautiful on mobile, tablet & desktop."
        compact
      >
        <Link href="/contact" className="btn btn-mirai">
          Schedule Free Consultation <i className="bi bi-arrow-right ms-1" />
        </Link>
        <Link href="#offerings" className="btn btn-mirai-outline">
          See What's Included
        </Link>
      </Hero>

      {/* ── Intro split ── */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-glass p-4 p-lg-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 mirai-reveal">
                <span className="mirai-eyebrow">Your Digital Storefront</span>
                <h2 className="mt-2 mb-4">
                  In Today&apos;s World, Your Website Is the{" "}
                  <span className="text-gradient">Face of Your Business</span>
                </h2>
                <p className="text-muted-mirai fs-5 mb-4">
                  Whether you are a shop owner, freelancer, or growing company — we help you
                  go online with a website that works beautifully on every device.
                </p>
                <div className="d-flex flex-column gap-3">
                  {["Works perfectly on mobile, tablet & desktop", "Fast-loading and SEO optimised from day one", "Delivered in just 5–7 days"].map((pt) => (
                    <div key={pt} className="d-flex align-items-center gap-3">
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(79,140,255,0.15)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                        <i className="bi bi-check-lg" style={{ color: "#4F8CFF", fontSize: "0.85rem" }} />
                      </div>
                      <span className="text-muted-mirai">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 d-flex justify-content-center mirai-reveal">
                <IllustrationHero />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Offer ── */}
      <section id="offerings" className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="mirai-eyebrow">Comprehensive Services</span>
            <h2 className="mt-2">
              What We <span className="text-gradient">Offer</span>
            </h2>
            <p className="text-muted-mirai mt-3">
              Comprehensive web development services tailored for your business needs.
            </p>
          </div>

          <div className="row g-4">
            {offerings.map((item) => (
              <div key={item.title} className="col-md-6 col-lg-3">
                <div
                  className="mirai-card h-100 mirai-reveal"
                  style={{ borderColor: item.color + "22" }}
                >
                  <div
                    className="mirai-icon mb-4"
                    style={{ background: item.color + "18", color: item.color }}
                  >
                    <i className={`bi bi-${item.icon}`} style={{ fontSize: "1.3rem" }} />
                  </div>
                  <h3 className="fw-semibold mb-2" style={{ fontSize: "1rem" }}>
                    {item.title}
                  </h3>
                  <p className="text-muted-mirai small mb-0">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section style={{ padding: "2.5rem 0", borderBlock: "1px solid rgba(255,255,255,0.07)", background: "rgba(79,140,255,0.04)" }}>
        <div className="container">
          <div className="row g-4 text-center">
            {[
              { value: "5–7", unit: "Days", label: "Average Delivery" },
              { value: "5", unit: "Pages", label: "Included by Default" },
              { value: "100%", unit: "", label: "Mobile Responsive" },
              { value: "∞", unit: "", label: "WhatsApp Support" },
            ].map((s) => (
              <div key={s.label} className="col-6 col-md-3">
                <div className="mirai-reveal">
                  <div style={{ fontSize: "2.5rem", fontWeight: 800, fontFamily: "Sora, sans-serif", background: "linear-gradient(135deg,#4F8CFF,#8B5CF6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {s.value}<span style={{ fontSize: "1.2rem" }}>{s.unit}</span>
                  </div>
                  <p className="text-muted-mirai small mb-0 mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 600 }}>
            <span className="mirai-eyebrow">Why Choose Us?</span>
            <h2 className="mt-2">
              We&apos;re Committed to{" "}
              <span className="text-gradient">Exceptional Results</span>
            </h2>
            <p className="text-muted-mirai mt-3">
              We&apos;re committed to delivering exceptional web development services.
            </p>
          </div>
          <div className="row g-4">
            {whyUs.map((item) => (
              <div key={item.title} className="col-md-6">
                <div className="mirai-glass p-4 h-100 d-flex gap-4 align-items-start mirai-reveal" style={{ borderColor: item.color + "22" }}>
                  <div
                    style={{
                      width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                      background: item.color + "18", color: item.color,
                      display: "grid", placeItems: "center",
                    }}
                  >
                    <i className={`bi bi-${item.icon}`} style={{ fontSize: "1.4rem" }} />
                  </div>
                  <div>
                    <h3 className="fw-bold mb-2" style={{ fontSize: "1.05rem" }}>{item.title}</h3>
                    <p className="text-muted-mirai small mb-0">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Development Schedule ── */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 mirai-reveal">
              <span className="mirai-eyebrow">Timeline</span>
              <h2 className="mt-2 mb-4">
                Website Development{" "}
                <span className="text-gradient">Schedule</span>
              </h2>
              <p className="text-muted-mirai mb-4">
                From first call to go-live in just 5–7 days. Here&apos;s exactly how we work through
                your project, step by step.
              </p>
              <div className="d-flex justify-content-center justify-content-lg-start">
                <IllustrationSchedule />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="d-flex flex-column gap-3">
                {schedule.map((step, i) => (
                  <div
                    key={step.day}
                    className="mirai-glass p-4 d-flex gap-4 align-items-start mirai-reveal"
                    style={{ borderLeft: `3px solid ${step.color}`, borderRadius: "0.75rem" }}
                  >
                    <div style={{ flexShrink: 0, textAlign: "center" }}>
                      <div
                        style={{
                          width: 48, height: 48, borderRadius: "50%",
                          background: step.color + "18", color: step.color,
                          display: "grid", placeItems: "center", fontWeight: 700, fontSize: "0.7rem",
                          border: `1.5px solid ${step.color}44`,
                        }}
                      >
                        {i + 1}
                      </div>
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <span style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: step.color }}>
                          {step.day}
                        </span>
                        <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.12)", display: "inline-block" }} />
                        <span className="fw-bold" style={{ fontSize: "0.95rem" }}>{step.label}</span>
                      </div>
                      <p className="text-muted-mirai small mb-0">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What You Need to Provide ── */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 600 }}>
            <span className="mirai-eyebrow">Getting Started</span>
            <h2 className="mt-2">
              What You Need to <span className="text-gradient">Provide</span>
            </h2>
            <p className="text-muted-mirai mt-3">
              Simple requirements to get your website project started. We handle everything else.
            </p>
          </div>
          <div className="row g-3 justify-content-center">
            {requirements.map((req, i) => (
              <div key={req.label} className="col-md-6 col-lg-4">
                <div className="mirai-glass p-4 h-100 d-flex gap-3 align-items-start mirai-reveal">
                  <div
                    style={{
                      width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                      background: "rgba(79,140,255,0.12)", color: "#4F8CFF",
                      display: "grid", placeItems: "center",
                    }}
                  >
                    <i className={`bi bi-${req.icon}`} style={{ fontSize: "1.1rem" }} />
                  </div>
                  <div>
                    <h3 className="fw-bold mb-1" style={{ fontSize: "0.95rem" }}>{req.label}</h3>
                    <p className="text-muted-mirai small mb-0">{req.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Consultation CTA ── */}
      <section className="mirai-section pt-0">
        <div className="container">
          <CtaBanner
            title="Schedule Your Free Website Consultation"
            description="Talk to our friendly developer and get your website online in just 5–7 days."
            buttonLabel="Book Free Consultation"
            href="/contact"
          />
        </div>
      </section>
    </>
  );
}
