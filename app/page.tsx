import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mirai — IT Services Company in Hyderabad | Managed IT Services Provider India",
  description:
    "Mirai is a premier IT services company in Hyderabad, providing best IT support company for small business in Hyderabad, managed infrastructure solutions, cloud services, and affordable IT AMC services pricing Hyderabad.",
  keywords: [
    "IT services company in Hyderabad",
    "Managed IT services provider India",
    "Best IT support services for businesses",
    "IT infrastructure solutions company",
    "IT AMC services Hyderabad",
    "IT support for small business India",
    "Business IT solutions provider",
    "IT AMC services for companies",
    "Annual maintenance contract IT services",
    "Server maintenance services Hyderabad",
    "Outsourced IT support India",
    "Remote IT support services",
    "Desktop support services company",
    "best IT support company for small business in Hyderabad",
    "IT AMC services pricing Hyderabad",
  ],
  openGraph: {
    title: "Mirai — IT Services Company in Hyderabad",
    description: "Expert IT Support, Cloud Solutions & Infrastructure Management.",
  },
};

const services = [
  { icon: "cloud", title: "Cloud Solutions", description: "AWS, Azure & GCP setup, migration and optimisation." },
  { icon: "diagram-3", title: "Network Infrastructure", description: "LAN/WAN design, routers, switches and monitoring." },
  { icon: "shield-check", title: "Cybersecurity", description: "Firewalls, EDR, SIEM and zero-trust architectures." },
  { icon: "headset", title: "IT Support & AMC", description: "24/7 helpdesk and annual maintenance contracts." },
  { icon: "wifi", title: "Wireless Systems", description: "Enterprise Wi-Fi, mesh networks and access points." },
  { icon: "code-slash", title: "Software Solutions", description: "Licensed software, custom apps and integrations." },
  { icon: "hdd-stack", title: "Data Centers", description: "Server deployment, virtualisation and DR." },
  { icon: "telephone", title: "Communication Systems", description: "VoIP, IP-PBX and collaboration platforms." },
  { icon: "camera-video", title: "Surveillance", description: "CCTV, IP cameras and video management." },
];

const features = [
  { icon: "activity", title: "24/7 Monitoring", description: "Round-the-clock NOC keeps every system observable." },
  { icon: "shield-lock", title: "Enterprise Security", description: "Zero-trust principles baked into every deployment." },
  { icon: "graph-up", title: "Cost Optimization", description: "FinOps-driven architectures reduce wasted spend." },
  { icon: "stack", title: "Scalable Architecture", description: "Built to grow from startup to enterprise scale." },
];

const products = [
  { icon: "shield", title: "Firewalls" },
  { icon: "shield-exclamation", title: "Antivirus" },
  { icon: "router", title: "Networking Devices" },
  { icon: "camera-video", title: "CCTV Systems" },
  { icon: "camera-reels", title: "Conferencing Tools" },
  { icon: "box-seam", title: "Licensed Software" },
];

const trust = ["TechCorp", "NovaBank", "Helix Health", "Orbit", "Vertex", "Pinnacle"];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Smart IT · Built for Scale"
        title="Powering Business Growth with"
        highlight="Smart IT Solutions"
        description="Cloud, Security, Networking & Digital Infrastructure designed for modern businesses."
      >
        <Link href="/contact" className="btn btn-mirai">
          Get Free Consultation <i className="bi bi-arrow-right ms-1" />
        </Link>
        <Link href="/services/cloud" className="btn btn-mirai-outline">
          View Services
        </Link>
      </Hero>

      {/* Trust bar — infinite horizontal scroll */}
      <section className="mirai-trust">
        <div className="text-center mb-4">
          <p className="mirai-eyebrow">Trusted Hardware &amp; Technology Partners</p>
        </div>
        <div className="mirai-trust-track-wrapper">
          <div className="mirai-trust-track">
            {(
              [
                { img: "Our Trusted Brands Sophos.png",      name: "Sophos" },
                { img: "Our Trusted Brands barracuda.png",   name: "Barracuda" },
                { img: "Our Trusted Brands checkpoint.png",  name: "Check Point" },
                { img: "Our Trusted Brands sonicwall.png",   name: "SonicWall" },
                { img: "Our Trusted Brandsfortinet.png",     name: "Fortinet" },
                { img: "Our Trusted Brandsubiquit.png",      name: "Ubiquiti" },
                { img: "Dell.png",                           name: "Dell" },
                { img: "HP.png",                             name: "HP" },
              ] as { img: string; name: string }[]
            )
              /* duplicate for seamless loop */
              .concat([
                { img: "Our Trusted Brands Sophos.png",      name: "Sophos" },
                { img: "Our Trusted Brands barracuda.png",   name: "Barracuda" },
                { img: "Our Trusted Brands checkpoint.png",  name: "Check Point" },
                { img: "Our Trusted Brands sonicwall.png",   name: "SonicWall" },
                { img: "Our Trusted Brandsfortinet.png",     name: "Fortinet" },
                { img: "Our Trusted Brandsubiquit.png",      name: "Ubiquiti" },
                { img: "Dell.png",                           name: "Dell" },
                { img: "HP.png",                             name: "HP" },
              ])
              .map(({ img, name }, i) => (
                <div key={`${name}-${i}`} className="mirai-trust-logo">
                  <img
                    src={`/images/${img}`}
                    alt={name}
                    style={{ height: "38px", width: "auto", maxWidth: "110px", objectFit: "contain", filter: "brightness(1.5) grayscale(0.3)" }}
                  />
                  <span className="mirai-trust-label">{name}</span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mirai-section position-relative overflow-hidden">
        <div className="services-glow-bg" />
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 700 }}>
            <p className="mirai-eyebrow">Enterprise Solutions</p>
            <h2 className="mt-2 fw-bold">Our Core <span className="text-gradient">Services</span></h2>
            <p className="text-muted-mirai mt-3 fs-5">
              A complete portfolio of managed IT services designed to power your business growth and digital transformation.
            </p>
          </div>
          <div className="row g-4 mt-2">
            {services.map((s) => (
              <div key={s.title} className="col-12 col-sm-6 col-lg-4">
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Solutions */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <p className="mirai-eyebrow">Enterprise Grade</p>
            <h2 className="mt-2">Strategic <span className="text-gradient">Solutions</span></h2>
            <p className="text-muted-mirai mt-3">
              Advanced technology frameworks designed to solve complex business challenges.
            </p>
          </div>
          <div className="row g-4">
            {[
              { title: "Cloud Solutions", desc: "M365, Azure, AWS & GCP ecosystems.", icon: "cloud", href: "/solutions/cloud", color: "#4F8CFF" },
              { title: "Software Solutions", desc: "ERP, CRM & Custom App development.", icon: "code-slash", href: "/solutions/software", color: "#8B5CF6" },
              { title: "Business Continuity", desc: "Disaster recovery & data protection.", icon: "shield-check", href: "/solutions/connectivity", color: "#34D399" },
              { title: "Web Development", desc: "High-performance enterprise websites.", icon: "window", href: "/solutions/web-dev", color: "#F87171" }
            ].map((s) => (
              <div key={s.title} className="col-md-6 col-lg-3">
                <Link href={s.href} className="solution-card h-100">
                  <div className="mirai-glass p-4 h-100 d-flex flex-column">
                    <div className="mirai-icon mb-4" style={{ background: s.color + '15', color: s.color, width: 50, height: 50 }}>
                      <i className={`bi bi-${s.icon}`} style={{ fontSize: "1.25rem" }} />
                    </div>
                    <h3 className="h6 fw-bold mb-3">{s.title}</h3>
                    <p className="text-muted-mirai small mb-0">{s.desc}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split feature */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 mirai-reveal">
              <p className="mirai-eyebrow">Engineered for impact</p>
              <h2 className="mt-2">
                Built for <span className="text-gradient">Performance, Security &amp; Scale</span>
              </h2>
              <p className="text-muted-mirai mt-3">
                Every Mirai deployment is engineered around four non-negotiables — uptime,
                security, cost efficiency and clean scalability.
              </p>
              <div className="row g-3 mt-3">
                {features.map((f) => (
                  <div key={f.title} className="col-sm-6 d-flex gap-3">
                    <div className="mirai-icon mb-0" style={{ width: 40, height: 40 }}>
                      <i className={`bi bi-${f.icon}`} />
                    </div>
                    <div>
                      <h3 className="fw-semibold mb-1" style={{ fontSize: "1rem" }}>{f.title}</h3>
                      <p className="text-muted-mirai small mb-0">{f.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="position-relative mirai-glass" style={{ height: 400 }}>
                <div className="mirai-hero-grid" />
                <div className="position-absolute top-50 start-50 translate-middle"
                  style={{ width: 200, height: 200, borderRadius: "50%", background: "var(--mirai-gradient)", filter: "blur(60px)", opacity: 0.4 }} />
                <FloatCard top={24} right={24} icon="cloud" title="Cloud Infra" sub="99.99% uptime" />
                <FloatCard bottom={24} left={24} icon="shield-check" title="Zero-Trust" sub="Security baked in" delay="1.5s" />
                <FloatCard bottom={48} right={36} icon="activity" title="24/7 NOC" sub="Always watching" delay="3s" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <p className="mirai-eyebrow">Hardware &amp; Software</p>
            <h2 className="mt-2">Our IT Products</h2>
            <p className="text-muted-mirai mt-3">
              Premium, OEM-certified hardware and software solutions from global technology leaders.
            </p>
          </div>
          <div className="row g-4">
            {[
              { img: "Dell laptops.png", title: "Business Laptops" },
              { img: "Lenovo desktop.png", title: "Enterprise Desktops" },
              { img: "Hp wireless printer.png", title: "Office Printers" },
              { img: "Access Points (Wireless).png", title: "Networking Gear" },
              { img: "Surveillance Systems (CCTV)1.png", title: "Security Systems" },
              { img: "Office 365 (Microsoft 365) Services.png", title: "Licensed Software" }
            ].map((p) => (
              <div key={p.title} className="col-6 col-md-4 col-lg-2">
                <div className="mirai-card p-0 text-center overflow-hidden h-100 mirai-reveal">
                  <div className="position-relative bg-white" style={{ height: "120px" }}>
                    <img
                      src={`/images/${p.img}`}
                      alt={p.title}
                      style={{ width: "100%", height: "100%", objectFit: "contain", padding: "15px" }}
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="fw-bold mb-0" style={{ fontSize: "0.85rem" }}>{p.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Get a Free IT Audit Today"
        description="Transform your infrastructure with expert guidance from Mirai engineers."
      />
    </>
  );
}

function FloatCard({
  icon, title, sub, top, bottom, left, right, delay,
}: {
  icon: string; title: string; sub: string;
  top?: number; bottom?: number; left?: number; right?: number; delay?: string;
}) {
  return (
    <div
      className="mirai-glass position-absolute p-3"
      style={{
        top, bottom, left, right,
        animation: "mirai-float 6s ease-in-out infinite",
        animationDelay: delay,
      }}
    >
      <i className={`bi bi-${icon} text-primary mb-2 d-block`} style={{ fontSize: "1.4rem" }} />
      <p className="fw-semibold mb-0 small">{title}</p>
      <p className="text-muted-mirai mb-0" style={{ fontSize: "0.75rem" }}>{sub}</p>
    </div>
  );
}
