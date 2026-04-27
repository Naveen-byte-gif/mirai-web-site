import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function NetworkingPage() {
  const brands = [
    { name: "Cisco", model: "Catalyst & Nexus", desc: "Foundational networking for small business to massive data centers." },
    { name: "Aruba", model: "CX Switches & APs", desc: "Edge-to-cloud security with automated network orchestration." },
    { name: "Juniper", model: "EX & MX Series", desc: "AI-driven networking for modern, scalable cloud architectures." },
    { name: "MikroTik", model: "Cloud Core Routers", desc: "High-performance routing for ISPs and enterprise backbones." }
  ];

  const features = [
    { title: "High-Density Wi-Fi", desc: "Wi-Fi 6/6E solutions for warehouses, offices, and public spaces." },
    { title: "Network Virtualisation", desc: "Software-defined networking for flexible and secure segmentation." },
    { title: "Automated Switching", desc: "Self-configuring switches that reduce human error and downtime." },
    { title: "Cloud Management", desc: "Monitor and manage your global network from a single dashboard." }
  ];

  return (
    <>
      <Hero
        eyebrow="Infrastructure"
        title="Enterprise"
        highlight="Networking"
        description="Connect your workforce with high-availability LAN, WAN, and Wireless solutions designed for the digital age."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Unbreakable <span className="text-gradient">Connectivity</span></h2>
              <p className="text-muted-mirai mb-5">
                We build networks that never sleep. From enterprise-grade switching to high-density Wi-Fi, our networking solutions are engineered for maximum throughput and zero downtime.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-router" /></div>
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
                  src="/images/Network Design & Architecture.png" 
                  alt="Network Infrastructure" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Networking Portfolio</h3>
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
          title="Optimise Your Network" 
          description="Get a free network performance audit to identify bottlenecks and security gaps."
          buttonLabel="Request Network Audit" 
        />
      </div>
    </>
  );
}

