import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Software Solutions — Mirai Cloud IT Services",
  description:
    "Custom software solutions — CRM, ERP, internal portals, and automation tools to streamline operations and boost organizational efficiency.",
  openGraph: {
    title: "Software Solutions — Mirai Cloud IT Services",
    description:
      "Transform your business with custom software that grows with you.",
  },
};

/* ─── SVG Illustrations ─── */

const IllustrationCode = () => (
  <svg viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 480 }}>
    {/* Editor window */}
    <rect x="30" y="20" width="420" height="280" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" strokeWidth="1.5"/>
    <rect x="30" y="20" width="420" height="40" rx="14" fill="rgba(255,255,255,0.055)"/>
    <rect x="30" y="48" width="420" height="12" fill="rgba(255,255,255,0.055)"/>
    {/* Title bar dots */}
    <circle cx="58" cy="40" r="6" fill="#F87171" opacity=".75"/>
    <circle cx="78" cy="40" r="6" fill="#FBBF24" opacity=".75"/>
    <circle cx="98" cy="40" r="6" fill="#34D399" opacity=".75"/>
    {/* Tabs */}
    <rect x="120" y="32" width="70" height="16" rx="6" fill="rgba(79,140,255,0.25)"/>
    <rect x="198" y="32" width="60" height="16" rx="6" fill="rgba(255,255,255,0.05)"/>
    <rect x="266" y="32" width="60" height="16" rx="6" fill="rgba(255,255,255,0.05)"/>
    {/* Sidebar file tree */}
    <rect x="30" y="60" width="90" height="240" rx="0" fill="rgba(255,255,255,0.025)"/>
    {["src/", "  app/", "  components/", "  lib/", "package.json"].map((t, i) => (
      <rect key={i} x="38" y={76 + i * 22} width={i === 0 ? 70 : 60} height="8" rx="4"
        fill={i === 0 ? "rgba(79,140,255,0.35)" : "rgba(255,255,255,0.08)"}/>
    ))}
    {/* Code lines */}
    {[
      { w: 60, c: "#8B5CF6" }, { w: 120, c: "rgba(255,255,255,0.12)" }, { w: 0, c: "" },
      { w: 40, c: "#4F8CFF" }, { w: 80, c: "rgba(255,255,255,0.12)" },
      { w: 100, c: "rgba(255,255,255,0.08)" }, { w: 80, c: "rgba(255,255,255,0.08)" },
      { w: 0, c: "" },
      { w: 40, c: "#F87171" }, { w: 60, c: "rgba(255,255,255,0.12)" },
      { w: 110, c: "rgba(255,255,255,0.08)" },
      { w: 0, c: "" },
      { w: 40, c: "#34D399" }, { w: 90, c: "rgba(255,255,255,0.12)" },
    ].map((line, i) => line.w > 0 ? (
      <rect key={i} x={135} y={76 + i * 14} width={line.w} height="7" rx="3.5" fill={line.c}/>
    ) : null)}
    {/* Second column of lines */}
    {[80,100,60,120,80,90].map((w, i) => (
      <rect key={i} x={300} y={76 + i * 14} width={w} height="7" rx="3.5" fill="rgba(255,255,255,0.07)"/>
    ))}
    {/* Cursor blink */}
    <rect x="135" y="270" width="2" height="14" rx="1" fill="#4F8CFF" opacity="0.9"/>
    {/* Floating badge — "Build Complete" */}
    <rect x="310" y="240" width="120" height="38" rx="10" fill="rgba(11,15,26,0.92)" stroke="rgba(52,211,153,0.4)" strokeWidth="1"/>
    <circle cx="327" cy="259" r="7" fill="rgba(52,211,153,0.5)"/>
    <rect x="340" y="253" width="72" height="6" rx="3" fill="rgba(255,255,255,0.35)"/>
    <rect x="340" y="263" width="50" height="5" rx="2.5" fill="rgba(52,211,153,0.4)"/>
  </svg>
);

const IllustrationAutomation = () => (
  <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 260 }}>
    {/* Nodes */}
    {[
      { x: 40, y: 40, c: "#4F8CFF", icon: "⚙" },
      { x: 150, y: 40, c: "#8B5CF6", icon: "📋" },
      { x: 260, y: 40, c: "#34D399", icon: "✓" },
    ].map((n, i) => (
      <g key={i}>
        <circle cx={n.x} cy={n.y} r="22" fill={n.c + "20"} stroke={n.c + "60"} strokeWidth="1.5"/>
        <circle cx={n.x} cy={n.y} r="14" fill={n.c + "30"}/>
      </g>
    ))}
    {/* Arrows */}
    <line x1="63" y1="40" x2="127" y2="40" stroke="rgba(79,140,255,0.4)" strokeWidth="1.5" strokeDasharray="4 3"/>
    <polygon points="127,35 138,40 127,45" fill="rgba(79,140,255,0.5)"/>
    <line x1="173" y1="40" x2="237" y2="40" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5" strokeDasharray="4 3"/>
    <polygon points="237,35 248,40 237,45" fill="rgba(139,92,246,0.5)"/>
    {/* Boxes below */}
    {[
      { x: 10, y: 80, label: "Leave Request", c: "#4F8CFF" },
      { x: 100, y: 80, label: "IT Ticketing", c: "#8B5CF6" },
      { x: 190, y: 80, label: "Task Tracking", c: "#34D399" },
    ].map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={b.y} width={75} height={50} rx="8" fill="rgba(255,255,255,0.03)" stroke={b.c + "44"} strokeWidth="1"/>
        <rect x={b.x + 8} y={b.y + 10} width={40} height="6" rx="3" fill={b.c + "55"}/>
        <rect x={b.x + 8} y={b.y + 22} width={55} height="5" rx="2.5" fill="rgba(255,255,255,0.1)"/>
        <rect x={b.x + 8} y={b.y + 33} width={45} height="5" rx="2.5" fill="rgba(255,255,255,0.07)"/>
      </g>
    ))}
    {/* Data flow bar */}
    <rect x="10" y="150" width="240" height="30" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <rect x="10" y="150" width="180" height="30" rx="8" fill="url(#swg1)"/>
    <text x="20" y="170" fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="600">Automation Active — 75%</text>
    <defs>
      <linearGradient id="swg1" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#4F8CFF" stopOpacity="0.3"/>
        <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.3"/>
      </linearGradient>
    </defs>
  </svg>
);

const IllustrationData = () => (
  <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", maxWidth: 260 }}>
    {/* Database cylinder */}
    <ellipse cx="130" cy="50" rx="80" ry="20" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
    <rect x="50" y="50" width="160" height="80" fill="rgba(139,92,246,0.08)"/>
    <rect x="50" y="50" width="160" height="80" fill="none" stroke="rgba(139,92,246,0.3)" strokeWidth="1.5"/>
    <ellipse cx="130" cy="130" rx="80" ry="20" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
    {/* Horizontal stripes */}
    <ellipse cx="130" cy="78" rx="80" ry="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    <ellipse cx="130" cy="104" rx="80" ry="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
    {/* Lock icon overlay */}
    <rect x="113" y="82" width="34" height="26" rx="5" fill="rgba(139,92,246,0.3)" stroke="rgba(139,92,246,0.5)" strokeWidth="1.2"/>
    <path d="M121 82 Q121 72 130 72 Q139 72 139 82" stroke="rgba(139,92,246,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <circle cx="130" cy="97" r="4" fill="rgba(255,255,255,0.5)"/>
    {/* Floating chips */}
    <rect x="10" y="20" width="30" height="14" rx="7" fill="rgba(79,140,255,0.25)" stroke="rgba(79,140,255,0.4)" strokeWidth="1"/>
    <rect x="220" y="40" width="30" height="14" rx="7" fill="rgba(52,211,153,0.25)" stroke="rgba(52,211,153,0.4)" strokeWidth="1"/>
    <rect x="10" y="140" width="30" height="14" rx="7" fill="rgba(248,113,113,0.25)" stroke="rgba(248,113,113,0.4)" strokeWidth="1"/>
  </svg>
);

/* ─── Data ─── */

const solutions = [
  {
    icon: "code-slash",
    title: "Custom Applications",
    color: "#4F8CFF",
    desc: "Tailored software solutions for your unique business needs.",
    items: ["ERP Systems", "CRM Systems", "Business Portals"],
  },
  {
    icon: "arrow-repeat",
    title: "Workflow Automation",
    color: "#8B5CF6",
    desc: "Streamline processes and eliminate manual tasks.",
    items: ["Leave request systems", "IT ticketing solutions", "Task tracking & alerts"],
    illustration: <IllustrationAutomation />,
  },
  {
    icon: "database",
    title: "Data Management Systems",
    color: "#34D399",
    desc: "Secure and efficient data handling solutions.",
    items: ["File sync & backup", "Role-based access control", "Encrypted document sharing"],
    illustration: <IllustrationData />,
  },
];

const tools = [
  { name: "Microsoft Power Apps", icon: "microsoft", color: "#4F8CFF", tag: "Low-Code Platform" },
  { name: "Odoo ERP", icon: "grid-3x3-gap", color: "#8B5CF6", tag: "ERP & CRM" },
  { name: "Zoho Creator", icon: "cloud-arrow-up", color: "#34D399", tag: "App Builder" },
  { name: "SharePoint", icon: "share", color: "#F87171", tag: "Collaboration" },
  { name: "ERPNext", icon: "boxes", color: "#FBBF24", tag: "Open-Source ERP" },
];

const benefits = [
  { icon: "lightning-charge", label: "Faster Operations", color: "#4F8CFF" },
  { icon: "diagram-3", label: "Centralized Control", color: "#8B5CF6" },
  { icon: "pencil-square", label: "Custom Design", color: "#34D399" },
  { icon: "robot", label: "Automation-Ready", color: "#F87171" },
  { icon: "arrows-fullscreen", label: "Scalable Architecture", color: "#FBBF24" },
];

export default function SoftwareSolutionsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <Hero
        eyebrow="Software Solutions"
        title="Powerful Software Solutions to"
        highlight="Transform Your Business"
        description="We design, develop, and deploy custom software tailored to your business processes — CRM, ERP, internal portals, and automation tools that streamline operations and boost efficiency."
        compact
      >
        <Link href="/contact" className="btn btn-mirai">
          Request Project Demo <i className="bi bi-arrow-right ms-1" />
        </Link>
        <Link href="#solutions" className="btn btn-mirai-outline">
          Explore Solutions
        </Link>
      </Hero>

      {/* ── Intro Split ── */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-glass p-4 p-lg-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 mirai-reveal">
                <span className="mirai-eyebrow">Why Custom Software?</span>
                <h2 className="mt-2 mb-4">
                  Custom Software That{" "}
                  <span className="text-gradient">Grows With You</span>
                </h2>
                <p className="text-muted-mirai fs-5 mb-4">
                  Whether it&apos;s a CRM, an ERP, an internal portal, or an automation tool — we help
                  streamline operations, reduce manual workloads, and boost organizational efficiency.
                </p>
                <div className="d-flex flex-column gap-3">
                  {[
                    "Built around your exact business processes",
                    "Reduce manual workloads with intelligent automation",
                    "Scalable architecture that grows with your team",
                  ].map((pt) => (
                    <div key={pt} className="d-flex align-items-center gap-3">
                      <div
                        style={{
                          width: 28, height: 28, borderRadius: "50%",
                          background: "rgba(139,92,246,0.15)",
                          display: "grid", placeItems: "center", flexShrink: 0,
                        }}
                      >
                        <i className="bi bi-check-lg" style={{ color: "#8B5CF6", fontSize: "0.85rem" }} />
                      </div>
                      <span className="text-muted-mirai">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6 mirai-reveal d-flex justify-content-center">
                <IllustrationCode />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Solutions Cards ── */}
      <section id="solutions" className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="mirai-eyebrow">What We Build</span>
            <h2 className="mt-2">
              Powerful <span className="text-gradient">Software Solutions</span>
            </h2>
            <p className="text-muted-mirai mt-3">
              Transform your business with custom software that grows with you.
            </p>
          </div>

          <div className="row g-4">
            {solutions.map((sol) => (
              <div key={sol.title} className="col-md-6 col-lg-4">
                <div
                  className="mirai-card h-100 mirai-reveal d-flex flex-column"
                  style={{ borderColor: sol.color + "30" }}
                >
                  {/* Icon + title */}
                  <div
                    className="mirai-icon mb-4"
                    style={{ background: sol.color + "18", color: sol.color }}
                  >
                    <i className={`bi bi-${sol.icon}`} style={{ fontSize: "1.4rem" }} />
                  </div>
                  <h3 className="fw-bold mb-1" style={{ fontSize: "1.1rem" }}>
                    {sol.title}
                  </h3>
                  <p className="text-muted-mirai small mb-4">{sol.desc}</p>

                  {/* Sub-items */}
                  <div className="d-flex flex-column gap-2 mt-auto">
                    {sol.items.map((item) => (
                      <div
                        key={item}
                        className="d-flex align-items-center gap-2 px-3 py-2"
                        style={{
                          borderRadius: "0.5rem",
                          background: sol.color + "0D",
                          border: `1px solid ${sol.color}22`,
                        }}
                      >
                        <i
                          className="bi bi-arrow-right-short"
                          style={{ color: sol.color, fontSize: "1rem", flexShrink: 0 }}
                        />
                        <span className="small" style={{ color: "var(--mirai-text-muted)" }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Optional illustration */}
                  {sol.illustration && (
                    <div className="mt-4 d-flex justify-content-center opacity-75">
                      {sol.illustration}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits strip ── */}
      <section
        style={{
          padding: "2.5rem 0",
          borderBlock: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(139,92,246,0.04)",
        }}
      >
        <div className="container">
          <div className="text-center mb-4">
            <span className="mirai-eyebrow">Why Choose Our Solutions?</span>
            <h3 className="mt-2" style={{ fontSize: "1.4rem" }}>
              Experience the Benefits that{" "}
              <span className="text-gradient">Drive Business Transformation</span>
            </h3>
          </div>
          <div className="row g-3 justify-content-center">
            {benefits.map((b) => (
              <div key={b.label} className="col-6 col-md-4 col-lg-2">
                <div
                  className="mirai-glass p-3 text-center h-100 mirai-reveal"
                  style={{ borderColor: b.color + "30" }}
                >
                  <div
                    style={{
                      width: 48, height: 48, borderRadius: 12, margin: "0 auto 0.75rem",
                      background: b.color + "18", color: b.color,
                      display: "grid", placeItems: "center",
                    }}
                  >
                    <i className={`bi bi-${b.icon}`} style={{ fontSize: "1.3rem" }} />
                  </div>
                  <p className="fw-semibold mb-0" style={{ fontSize: "0.85rem" }}>
                    {b.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tools We Use ── */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 600 }}>
            <span className="mirai-eyebrow">Tools We Use</span>
            <h2 className="mt-2">
              Industry-Leading{" "}
              <span className="text-gradient">Platforms & Frameworks</span>
            </h2>
            <p className="text-muted-mirai mt-3">
              We leverage best-in-class platforms to build robust, scalable solutions.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {tools.map((tool) => (
              <div key={tool.name} className="col-6 col-md-4 col-lg">
                <div
                  className="mirai-glass p-4 text-center h-100 mirai-reveal"
                  style={{ borderColor: tool.color + "30" }}
                >
                  <div
                    style={{
                      width: 56, height: 56, borderRadius: 16, margin: "0 auto 1rem",
                      background: tool.color + "18", color: tool.color,
                      display: "grid", placeItems: "center",
                      border: `1.5px solid ${tool.color}30`,
                    }}
                  >
                    <i className={`bi bi-${tool.icon}`} style={{ fontSize: "1.5rem" }} />
                  </div>
                  <h3 className="fw-bold mb-1" style={{ fontSize: "0.95rem" }}>
                    {tool.name}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.1em",
                      textTransform: "uppercase", color: tool.color, opacity: 0.85,
                    }}
                  >
                    {tool.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Steps ── */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 600 }}>
            <span className="mirai-eyebrow">Our Process</span>
            <h2 className="mt-2">
              How We <span className="text-gradient">Build Your Solution</span>
            </h2>
          </div>
          <div className="row g-0">
            {[
              { step: "01", title: "Requirement Analysis", desc: "Deep-dive into your workflows, pain points, and goals.", icon: "journal-text", color: "#4F8CFF" },
              { step: "02", title: "Design & Architecture", desc: "System design, database schema, and UI/UX wireframes.", icon: "layers", color: "#8B5CF6" },
              { step: "03", title: "Build & Integrate", desc: "Agile development sprints with regular progress updates.", icon: "code-slash", color: "#34D399" },
              { step: "04", title: "Test & Deploy", desc: "Quality assurance, UAT, and production deployment.", icon: "rocket-takeoff", color: "#F87171" },
            ].map((step, i) => (
              <div key={step.step} className="col-md-6 col-lg-3">
                <div
                  className="mirai-reveal p-4 h-100 text-center"
                  style={{
                    borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : undefined,
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    style={{
                      width: 60, height: 60, borderRadius: "50%", margin: "0 auto 1.25rem",
                      background: step.color + "18", color: step.color,
                      display: "grid", placeItems: "center",
                      border: `1.5px solid ${step.color}40`,
                      fontSize: "1.5rem", fontWeight: 800, fontFamily: "Sora, sans-serif",
                    }}
                  >
                    <i className={`bi bi-${step.icon}`} style={{ fontSize: "1.3rem" }} />
                  </div>
                  <div
                    style={{
                      fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em",
                      textTransform: "uppercase", color: step.color, marginBottom: "0.5rem",
                    }}
                  >
                    Step {step.step}
                  </div>
                  <h3 className="fw-bold mb-2" style={{ fontSize: "1rem" }}>{step.title}</h3>
                  <p className="text-muted-mirai small mb-0">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mirai-section pt-0">
        <div className="container">
          <CtaBanner
            title="Transform Your Business with Custom Software"
            description="Let's build the tools that power your future. Talk to our team today."
            buttonLabel="Request Project Demo"
            href="/contact"
          />
        </div>
      </section>
    </>
  );
}
