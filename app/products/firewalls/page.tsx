import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function FirewallsPage() {
  const brands = [
    { name: "Fortinet", model: "FortiGate Series", desc: "Industry-leading secure SD-WAN and universal proxy." },
    { name: "Sophos", model: "Sophos Firewall", desc: "Xstream architecture with high-performance TLS inspection." },
    { name: "Palo Alto", model: "PA-Series", desc: "ML-powered Next-Generation Firewalls for total visibility." },
    { name: "Cisco", model: "Firepower / Meraki", desc: "Unified security for campus, branch, and data center." }
  ];

  const features = [
    { title: "Intrusion Prevention", desc: "Advanced threat protection against known and zero-day attacks." },
    { title: "Deep Packet Inspection", desc: "Granular control over applications, users, and content." },
    { title: "SD-WAN Integration", desc: "Optimised connectivity for cloud-first enterprises." },
    { title: "Central Management", desc: "Single-pane-of-glass visibility across your entire estate." }
  ];

  return (
    <>
      <Hero
        eyebrow="Network Security"
        title="Next-Generation"
        highlight="Firewalls"
        description="Protect your perimeter with world-class firewall solutions engineered for performance and unbreakable security."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Enterprise Grade <span className="text-gradient">Protection</span></h2>
              <p className="text-muted-mirai mb-5">
                We design and deploy security architectures that protect your business from the core to the cloud. Our firewall solutions offer deep visibility, automated protection, and simplified management.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-check-circle-fill" /></div>
                      <div>
                        <h4 className="h6 mb-1">{f.title}</h4>
                        <p className="text-muted-mirai small mb-0">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="position-relative rounded-4 overflow-hidden mirai-glass p-1">
                <Image 
                  src="/images/Firewall & Network Security.png" 
                  alt="Network Security" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Authorised Partner Ecosystem</h3>
                <div className="d-flex flex-column gap-4">
                  {brands.map(b => (
                    <div key={b.name} className="brand-item pb-3 border-bottom border-white-10">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-bold text-primary">{b.name}</span>
                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle small">{b.model}</span>
                      </div>
                      <p className="text-muted-mirai small mb-0">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mt-5 mb-5">
        <CtaBanner 
          title="Secure Your Perimeter" 
          description="Schedule a security audit to find the perfect firewall for your bandwidth and user requirements."
          buttonLabel="Request Security Audit" 
        />
      </div>
    </>
  );
}

