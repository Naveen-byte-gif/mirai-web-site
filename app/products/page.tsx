import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Enterprise IT Products — Mirai",
  description: "OEM-certified hardware and software from the world's most trusted brands.",
};

const products = [
  { 
    icon: "shield-lock", 
    title: "Firewalls", 
    description: "Next-generation network security and perimeter defense.", 
    brands: ["Fortinet", "Sophos", "Palo Alto", "Cisco"],
    href: "/products/firewalls",
    color: "#4F8CFF",
    image: "/images/Firewall Devices.png"
  },
  { 
    icon: "shield-exclamation", 
    title: "Antivirus", 
    description: "Cloud-native endpoint protection and EDR solutions.", 
    brands: ["CrowdStrike", "SentinelOne", "Bitdefender"],
    href: "/products/antivirus",
    color: "#8B5CF6",
    image: "/images/Endpoint Protection & Antivirus.png"
  },
  { 
    icon: "router", 
    title: "Networking", 
    description: "High-performance enterprise LAN/WAN infrastructure.", 
    brands: ["Cisco", "Aruba", "Juniper", "MikroTik"],
    href: "/products/networking",
    color: "#34D399",
    image: "/images/Switches & Routers.png"
  },
  { 
    icon: "camera-video", 
    title: "Surveillance", 
    description: "AI-powered IP monitoring and video management.", 
    brands: ["Hikvision", "Dahua", "Axis", "Bosch"],
    href: "/products/surveillance",
    color: "#F87171",
    image: "/images/Surveillance Systems (CCTV)1.png"
  },
  { 
    icon: "camera-reels", 
    title: "Conferencing", 
    description: "Crystal clear audio and video for modern workspaces.", 
    brands: ["Logitech", "Poly", "Yealink", "Zoom"],
    href: "/products/conferencing",
    color: "#FBBF24",
    image: "/images/VoIP Phone Systems1.jpg"
  },
  { 
    icon: "box-seam", 
    title: "Software", 
    description: "Enterprise licensing and cloud productivity suites.", 
    brands: ["Microsoft 365", "Adobe", "Autodesk"],
    href: "/products/software",
    color: "#A78BFA",
    image: "/images/Office 365 (Microsoft 365) Services.png"
  },
];

export default function ProductsPage() {
  return (
    <>
      <Hero
        eyebrow="Products Catalog"
        title="Curated Enterprise"
        highlight="Technology"
        description="We partner with industry leaders to bring you OEM-certified hardware and software that powers global businesses."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4">
            {products.map((p) => (
              <div key={p.title} className="col-lg-4 col-md-6">
                <Link href={p.href} className="product-card-v2 h-100">
                  <div className="mirai-glass d-flex flex-column h-100">
                    {/* Image Section */}
                    <div className="product-card-image-wrapper">
                      <Image 
                        src={p.image} 
                        alt={p.title} 
                        fill
                        className="product-card-image"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="product-card-image-overlay">
                        <div className="d-flex align-items-center gap-2">
                          <div className="mirai-icon m-0" style={{ width: 36, height: 36, background: p.color, color: '#fff', boxShadow: `0 0 15px ${p.color}66` }}>
                            <i className={`bi bi-${p.icon}`} style={{ fontSize: "1rem" }} />
                          </div>
                          <h3 className="h5 mb-0 text-white" style={{ letterSpacing: "-0.01em" }}>{p.title}</h3>
                        </div>
                      </div>
                    </div>
                    
                    {/* Body Section */}
                    <div className="product-card-body flex-grow-1">
                      <p className="text-muted-mirai small mb-4" style={{ lineHeight: "1.6" }}>
                        {p.description}
                      </p>
                      
                      <div className="brand-section mb-4">
                        <p className="mirai-eyebrow mb-2" style={{ fontSize: "0.6rem", opacity: 0.6, letterSpacing: "0.15em" }}>Featured Brands</p>
                        <div className="d-flex flex-wrap gap-2">
                          {p.brands.map(brand => (
                            <span key={brand} className="brand-chip-v2">{brand}</span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto pt-3 d-flex align-items-center justify-content-between text-primary fw-semibold small border-top border-white-10">
                        <span>Explore Category</span>
                        <i className="bi bi-chevron-right" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mb-5">
        <CtaBanner 
          title="Looking for a specific model?" 
          description="Our procurement team can source almost any enterprise hardware or software you need."
          buttonLabel="Inquire Now" 
        />
      </div>
    </>
  );
}

