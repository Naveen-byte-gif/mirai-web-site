import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Data Center Services in Hyderabad – Secure, Scalable & High-Performance",
  description:
    "Build and manage enterprise-grade data center infrastructure in Hyderabad, Miyapur & across India with advanced security, virtualization, and hybrid cloud solutions.",
  keywords: "Data Center Hyderabad, Server Solutions, SAN NAS Storage, Virtualization VMware Hyper-V, Disaster Recovery, IT Infrastructure",
  openGraph: { 
    title: "Data Center Services in Hyderabad — Mirai Cloud IT Services", 
    description: "Secure, Scalable & High-Performance Data Center Infrastructure." 
  },
};

const dataCenterServices = [
  {
    image: "/images/Data Center Design & Implementation.png",
    title: "Data Center Design & Implementation",
    description: "Build a future-ready data center infrastructure tailored to your business needs.",
    features: [
      "Planning & layout design",
      "Rack management & cabling",
      "Power, cooling & UPS integration",
      "Space optimization"
    ]
  },
  {
    image: "/images/Server & Storage Solutions.png",
    title: "Server & Storage Solutions",
    description: "Deploy high-performance servers and storage systems for critical workloads.",
    features: [
      "Blade & rack server deployment",
      "SAN/NAS storage solutions",
      "Redundancy & failover systems",
      "Disk optimization"
    ]
  },
  {
    image: "/images/Virtualization & Resource Management.png",
    title: "Virtualization & Resource Management",
    description: "Optimize resources and reduce costs with advanced virtualization technologies.",
    features: [
      "VMware, Hyper-V, Proxmox setup",
      "Resource pooling & balancing",
      "VM migration & scaling",
      "Hardware cost reduction"
    ]
  },
  {
    image: "/images/Network Integration.png",
    title: "Network Integration",
    description: "Ensure seamless connectivity with secure, redundant network integration.",
    features: [
      "LAN/WAN architecture",
      "Firewall & perimeter security",
      "Redundant ISP links",
      "Failover mechanisms"
    ]
  },
  {
    image: "/images/Disaster Recovery & Business Continuity.png",
    title: "Disaster Recovery & Business Continuity",
    description: "Ensure maximum uptime with robust data replication and recovery solutions.",
    features: [
      "Data replication across locations",
      "Hybrid/cloud DR solutions",
      "Instant failover systems",
      "Regular testing & reporting"
    ]
  }
];

export default function DataCenterPage() {
  return (
    <>
      <Hero
        eyebrow="Enterprise Infrastructure"
        title="Data Center Services in Hyderabad –"
        highlight="Resilient & Scalable"
        description="Build and manage enterprise-grade data center infrastructure in Hyderabad, Miyapur & across India with advanced security, virtualization, and hybrid cloud solutions."
        compact
      />

      {/* Data Center Services Grid */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Core Capabilities</span>
            <h2 className="mt-2">Our Data Center Services</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {dataCenterServices.map((service, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="mirai-card p-0 h-100 mirai-reveal overflow-hidden">
                  <div className="position-relative" style={{ height: "200px" }}>
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill 
                      className="object-fit-cover"
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-dark bg-opacity-50 backdrop-blur">
                      <h3 className="h6 mb-0 text-white fw-bold">{service.title}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-muted-mirai small mb-4">{service.description}</p>
                    <ul className="list-unstyled mb-0">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="d-flex gap-2 mb-2 small text-muted-mirai">
                          <i className="bi bi-hdd-stack text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack / Expertise */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="mirai-glass p-4 p-md-5 mirai-reveal">
            <div className="row align-items-center g-4 text-center text-lg-start">
              <div className="col-lg-7">
                <h2 className="mb-4">Industry-Leading Technologies</h2>
                <p className="text-muted-mirai fs-5 mb-0">
                  We leverage best-in-class hardware and software from VMware, Microsoft, Cisco, Dell, and HP 
                  to deliver data center environments that are built for the future.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="d-flex flex-wrap justify-content-center gap-4">
                  <div className="mirai-glass p-3 px-4 d-flex align-items-center gap-2">
                    <i className="bi bi-cpu text-primary" />
                    <span className="fw-bold">Virtualization</span>
                  </div>
                  <div className="mirai-glass p-3 px-4 d-flex align-items-center gap-2">
                    <i className="bi bi-database text-primary" />
                    <span className="fw-bold">Storage SAN/NAS</span>
                  </div>
                  <div className="mirai-glass p-3 px-4 d-flex align-items-center gap-2">
                    <i className="bi bi-shield-lock text-primary" />
                    <span className="fw-bold">Perimeter Security</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mirai-section">
        <div className="container">
          <div className="mirai-cta mirai-reveal">
            <h2 className="display-6 fw-bold mb-3">Ready to Build or Upgrade Your Data Center?</h2>
            <p className="fs-5 text-white-50 mb-4 mx-auto" style={{ maxWidth: "700px" }}>
              Get a Free Data Center Consultation in Hyderabad. Let our experts design a performance roadmap for your infrastructure.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a href="/contact" className="btn btn-mirai btn-lg">Book Free Consultation</a>
              <a href="tel:+919100218218" className="btn btn-mirai-outline btn-lg">
                <i className="bi bi-telephone-outbound me-2" />
                Call: +91 9100218218
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
