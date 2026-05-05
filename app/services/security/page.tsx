import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Cybersecurity Services Company India | CCTV Installation Services Hyderabad",
  description:
    "Mirai is a top cybersecurity services company in India. Learn how to secure business network from hackers and get the best cost of CCTV installation for office Hyderabad and AP.",
  keywords: [
    "Firewall installation services Hyderabad",
    "Network security solutions for businesses",
    "Cybersecurity services company India",
    "Endpoint security solutions provider",
    "Business data protection services",
    "Antivirus solutions for companies",
    "IT security audit services Hyderabad",
    "Ransomware protection solutions",
    "CCTV installation services Hyderabad",
    "Office surveillance solutions India",
    "Security camera installation company",
    "IP camera setup services",
    "CCTV AMC services Hyderabad",
    "Business security systems installation",
    "Remote CCTV monitoring solutions",
    "how to secure business network from hackers",
    "cost of CCTV installation for office Hyderabad and AP",
  ],
  openGraph: {
    title: "Cybersecurity & Surveillance Solutions Hyderabad — Mirai Cloud IT Services",
    description: "Enterprise-grade Cybersecurity & CCTV Solutions for Modern Businesses.",
  },
};

const securityServices = [
  {
    image: "/images/Firewall & Network Security.png",
    title: "Firewall Deployment & Management",
    description: "Secure your network with next-generation firewall solutions and proactive threat monitoring.",
    features: [
      "NGFW deployment & configuration",
      "Intrusion prevention systems (IPS)",
      "Real-time threat monitoring",
      "Policy-based access control"
    ]
  },
  {
    image: "/images/Endpoint Protection & Antivirus.png",
    title: "Endpoint Protection & Antivirus",
    description: "Protect all devices with advanced endpoint security solutions and centralized management.",
    features: [
      "Multi-device protection (PCs, mobiles)",
      "Anti-malware & ransomware protection",
      "Automated scanning & patching",
      "Centralized management dashboard"
    ]
  },
  {
    image: "/images/Incident Response & Recovery.png",
    title: "Incident Response & Recovery",
    description: "Minimize damage with rapid incident response and data recovery strategies.",
    features: [
      "Threat detection & isolation",
      "Data recovery & restoration",
      "Cyber forensic analysis",
      "Prevention strategies"
    ]
  },
  {
    image: "/images/Data Encryption & Access Control.png",
    title: "Data Encryption & Access Control",
    description: "Ensure complete data protection with multi-factor authentication and encryption.",
    features: [
      "End-to-end encryption",
      "Role-based access (RBAC)",
      "Multi-factor authentication (MFA)",
      "Secure file sharing"
    ]
  },
  {
    image: "/images/Security Audits & Compliance.png",
    title: "Security Audits & Compliance",
    description: "Stay compliant with regular security audits, risk assessments, and vulnerability scanning.",
    features: [
      "Vulnerability scanning",
      "Compliance (ISO, GDPR, HIPAA)",
      "Risk analysis reports",
      "Security improvement plans"
    ]
  },
  {
    image: "/images/Email & Web Security.png",
    title: "Email & Web Security",
    description: "Protect communication channels from phishing, spam, and malicious web threats.",
    features: [
      "Spam filtering & threat detection",
      "Anti-phishing (SPF, DKIM, DMARC)",
      "Secure browsing tools",
      "Content filtering"
    ]
  }
];

export default function SecurityPage() {
  return (
    <>
      <Hero
        eyebrow="Cyber Defense"
        title="IT Security Services in Hyderabad –"
        highlight="Advanced Solutions"
        description="Protect your business from cyber threats with enterprise-grade IT security solutions in Hyderabad, Miyapur & across India. Secure your data, networks, and systems with expert cybersecurity services."
        compact
      />

      {/* Security Services Grid */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Layered Protection</span>
            <h2 className="mt-2">Our IT Security Services</h2>
          </div>
          <div className="row g-4">
            {securityServices.map((service, idx) => (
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
                          <i className="bi bi-shield-check text-primary" />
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

      {/* Trust & Compliance Section */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="mirai-glass p-4 p-md-5 mirai-reveal">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <h2 className="mb-4">Zero-Trust Security Framework</h2>
                <p className="text-muted-mirai fs-5">
                  We implement a zero-trust architecture to ensure that every access request is verified, 
                  authenticated, and authorized before granting access to your critical resources.
                </p>
                <div className="d-flex flex-wrap gap-4 mt-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary" />
                    <span className="fw-semibold">ISO 27001 Ready</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary" />
                    <span className="fw-semibold">GDPR Compliant</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary" />
                    <span className="fw-semibold">SOC 2 Standard</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 text-center">
                <div className="mirai-icon mx-auto" style={{ width: "80px", height: "80px" }}>
                  <i className="bi bi-lock-fill display-4" />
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
            <h2 className="display-6 fw-bold mb-3">Secure Your Business Today</h2>
            <p className="fs-5 text-white-50 mb-4 mx-auto" style={{ maxWidth: "700px" }}>
              Get a Free IT Security Assessment in Hyderabad. Identify vulnerabilities before attackers do.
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
