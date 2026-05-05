import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Business Continuity & Backup — Mirai",
  description: "Protect your business from downtime with enterprise-grade backup and recovery solutions.",
};

export default function ConnectivityPage() {
  const inclusions = [
    {
      title: "Cloud & Local Backup",
      desc: "Multi-layered backup strategy ensuring your data is safe both on-premise and in the secure cloud.",
      icon: "cloud-upload"
    },
    {
      title: "Disaster Recovery as a Service (DRaaS)",
      desc: "Rapid failover to a secondary environment in the event of a total site failure.",
      icon: "shield-check"
    },
    {
      title: "File Sync & Share Control",
      desc: "Securely share and collaborate on files while maintaining total control over access and encryption.",
      icon: "arrow-repeat"
    },
    {
      title: "Ransomware Protection",
      desc: "Immutable backups and behavioral monitoring to protect against data-locking attacks.",
      icon: "shield-lock"
    }
  ];

  const benefits = [
    { title: "Zero Downtime", desc: "Our solutions are engineered to keep your business running even during major incidents." },
    { title: "Rapid Recovery", desc: "Restore critical systems within minutes, not days, minimizing financial loss." },
    { title: "Compliant Storage", desc: "Meet strict industry regulations for data retention and privacy." }
  ];

  return (
    <>
      <Hero
        eyebrow="Resilience"
        title="Business Continuity"
        highlight="& Backup"
        description="Undiscovered events, whether caused by cyberattacks, system failure, or natural disasters, can disrupt your operations. We help you build a resilient infrastructure that protects your data and critical applications."
      >
        <Image 
          src="/images/Disaster Recovery & Business Continuity.png" 
          alt="Business Continuity" 
          width={600} 
          height={400} 
          className="rounded-4 shadow-lg border border-white-10 mt-5"
        />
      </Hero>

      <section className="mirai-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">What's <span className="text-gradient">Included</span></h2>
            <div className="mirai-hr mx-auto" />
          </div>

          <div className="row g-4 justify-content-center">
            {inclusions.map((p) => (
              <div key={p.title} className="col-lg-6 col-xl-3">
                <div className="mirai-glass p-4 h-100 border-white-10">
                  <div className="mirai-icon mb-4" style={{ background: "rgba(79, 140, 255, 0.1)", color: "#4F8CFF" }}>
                    <i className={`bi bi-${p.icon}`} />
                  </div>
                  <h3 className="h6 fw-bold mb-3">{p.title}</h3>
                  <p className="text-muted-mirai small mb-0">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-glass p-5">
            <h2 className="h3 mb-5 text-center">Business <span className="text-gradient">Benefits</span></h2>
            <div className="row g-5">
              {benefits.map(b => (
                <div key={b.title} className="col-md-4">
                  <div className="d-flex gap-3">
                    <div className="text-primary mt-1"><i className="bi bi-shield-check fs-4" /></div>
                    <div>
                      <h4 className="h6 fw-bold">{b.title}</h4>
                      <p className="text-muted-mirai small mb-0">{b.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container mt-5 mb-5">
        <CtaBanner 
          title="Protect Your Business Today" 
          description="Schedule a disaster recovery planning session with our experts."
          buttonLabel="Start Your Protection Plan" 
        />
      </div>
    </>
  );
}
