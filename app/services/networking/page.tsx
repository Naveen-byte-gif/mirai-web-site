import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Network Setup Services Hyderabad | Office Network Installation Company",
  description:
    "Mirai offers expert network setup services in Hyderabad, including office network installation, structured cabling, enterprise networking solutions, and LAN/WAN setup for businesses in India.",
  keywords: [
    "Network setup services Hyderabad",
    "Office network installation company",
    "Structured cabling services India",
    "Enterprise networking solutions",
    "LAN WAN setup services",
    "Network monitoring services provider",
    "Wireless networking solutions business",
  ],
  openGraph: {
    title: "Network Setup Services Hyderabad — Mirai Cloud IT Services",
    description: "Secure, Fast & Scalable Networking Solutions for Modern Enterprises.",
  },
};

const networkingServices = [
  {
    image: "/images/Network Design & Architecture.png",
    title: "Network Design & Architecture",
    description: "Design a robust, scalable, and future-ready network infrastructure tailored to your business.",
    features: [
      "Custom network planning",
      "Scalable LAN/WAN topologies",
      "Structured cabling & layout",
      "High-performance architecture"
    ]
  },
  {
    image: "/images/Firewall & Network Security.png",
    title: "Firewall & Network Security",
    description: "Protect your business with advanced network security solutions and proactive monitoring.",
    features: [
      "Firewall setup & configuration",
      "Intrusion prevention systems",
      "Secure VPN access",
      "Threat monitoring & control"
    ]
  },
  {
    image: "/images/Switches & Routers.png",
    title: "Switches & Routers",
    description: "Ensure seamless connectivity with enterprise-grade networking hardware and optimization.",
    features: [
      "Advanced routers & switches",
      "Redundant network setup",
      "Configuration & upgrades",
      "Performance optimization"
    ]
  },
  {
    image: "/images/Wireless Network (Wi-Fi Solutions).png",
    title: "Wireless Network (Wi-Fi Solutions)",
    description: "Deliver high-speed, reliable wireless connectivity across your entire workspace.",
    features: [
      "Office WiFi setup",
      "Guest network configuration",
      "Signal optimization & heat mapping",
      "Secure wireless access"
    ]
  },
  {
    image: "/images/Network Monitoring & Optimization.png",
    title: "Network Monitoring & Optimization",
    description: "Maintain peak performance with real-time monitoring and bandwidth management.",
    features: [
      "Real-time performance tracking",
      "Bandwidth management",
      "Issue detection & resolution",
      "Detailed reports & insights"
    ]
  },
  {
    image: "/images/VPN & Remote Access.png",
    title: "VPN & Remote Access",
    description: "Enable secure remote access for your team from anywhere with encrypted tunnels.",
    features: [
      "Encrypted VPN tunnels",
      "Multi-device access",
      "Secure authentication",
      "Remote workforce solutions"
    ]
  }
];

const whyChooseUs = [
  "Faster internet & application performance",
  "Improved internal communication",
  "Reduced downtime & network failures",
  "Scalable infrastructure for growth",
  "Industry-grade security & compliance"
];

export default function NetworkingPage() {
  return (
    <>
      <Hero
        eyebrow="Connectivity"
        title="Networking Services in Hyderabad –"
        highlight="Fast & Secure"
        description="Enhance your business connectivity with expert networking solutions in Hyderabad, Miyapur, Kukatpally & across India. We design, deploy, and manage high-performance networks engineered for stability."
        compact
      />

      {/* Networking Services Grid */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Enterprise Solutions</span>
            <h2 className="mt-2">Our Networking Services</h2>
          </div>
          <div className="row g-4">
            {networkingServices.map((service, idx) => (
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
                          <i className="bi bi-check2 text-primary" />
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

      {/* Why Choose Us Section */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="mirai-glass p-4 p-md-5 mirai-reveal">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <span className="mirai-eyebrow">Mirai Advantage</span>
                <h2 className="mt-3 mb-4">Why Businesses Choose Our Networking Services</h2>
                <div className="row g-4">
                  {whyChooseUs.map((item, idx) => (
                    <div key={idx} className="col-md-6">
                      <div className="d-flex align-items-center gap-3">
                        <div className="flex-shrink-0">
                          <div className="mirai-icon m-0" style={{ width: "32px", height: "32px" }}>
                            <i className="bi bi-shield-check" style={{ fontSize: "1rem" }} />
                          </div>
                        </div>
                        <span className="text-muted-mirai fw-medium">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5 text-center d-none d-lg-block">
                <div className="p-5">
                  <i className="bi bi-cpu text-primary display-1 opacity-25" />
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
            <h2 className="display-6 fw-bold mb-3">Ready to Upgrade Your Network Infrastructure?</h2>
            <p className="fs-5 text-white-50 mb-4 mx-auto" style={{ maxWidth: "700px" }}>
              Get a Free Network Health Check in Hyderabad. Our experts will analyze your current setup and provide a performance roadmap.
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
