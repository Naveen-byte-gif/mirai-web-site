import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Enterprise IT Solutions — Mirai",
  description: "Strategic IT solutions for cloud, security, and digital transformation.",
};

const solutions = [
  { 
    title: "Cloud Solutions", 
    description: "Office 365, Azure, AWS, and GCP setup, migration, and management.", 
    icon: "cloud", 
    href: "/solutions/cloud",
    color: "#4F8CFF"
  },
  { 
    title: "Software Solutions", 
    description: "Custom enterprise software development and ERP/CRM integrations.", 
    icon: "code-slash", 
    href: "/solutions/software",
    color: "#8B5CF6"
  },
  { 
    title: "Business Continuity", 
    description: "Enterprise-grade backup, disaster recovery, and ransomware protection.", 
    icon: "shield-check", 
    href: "/solutions/connectivity",
    color: "#34D399"
  },
  { 
    title: "Website Development", 
    description: "Modern, high-performance enterprise websites and web applications.", 
    icon: "window", 
    href: "/solutions/web-dev",
    color: "#F87171"
  }
];

export default function SolutionsPage() {
  return (
    <>
      <Hero
        eyebrow="Digital Transformation"
        title="Strategic Enterprise"
        highlight="Solutions"
        description="We design and implement technology solutions that solve complex business challenges and drive digital innovation."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4">
            {solutions.map((s) => (
              <div key={s.title} className="col-md-6">
                <Link href={s.href} className="solution-card h-100">
                  <div className="mirai-glass p-5 h-100 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div className="mirai-icon m-0" style={{ background: s.color + '15', color: s.color, width: 60, height: 60 }}>
                        <i className={`bi bi-${s.icon}`} style={{ fontSize: "1.5rem" }} />
                      </div>
                      <i className="bi bi-arrow-right text-muted-mirai fs-4" />
                    </div>
                    <h3 className="h4 mb-3">{s.title}</h3>
                    <p className="text-muted-mirai mb-0 flex-grow-1">{s.description}</p>
                    
                    <div className="mt-4 pt-4 border-top border-white-10 text-primary fw-semibold small d-flex align-items-center gap-2">
                      View Solution Details <i className="bi bi-chevron-right" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mt-5 mb-5">
        <CtaBanner 
          title="Transform Your Infrastructure" 
          description="Speak with our strategic consultants to design a custom solution for your business."
          buttonLabel="Request Consultation" 
        />
      </div>
    </>
  );
}
