import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Cloud Solutions — Mirai",
  description: "Enterprise-grade cloud infrastructure across Office 365, Azure, AWS, and GCP.",
};

export default function CloudSolutionsPage() {
  const cloudPlatforms = [
    {
      title: "Office 365 (Microsoft 365) Services",
      features: [
        "Exchange Online Email",
        "SharePoint & OneDrive Setup",
        "Microsoft Teams Implementation",
        "MFA, Intune & Conditional Access",
        "Azure AD Integration",
        "Backup, Mail Flow, & DLP Policies"
      ],
      icon: "microsoft"
    },
    {
      title: "Microsoft Azure Cloud Services",
      features: [
        "VM Deployment",
        "Azure AD, Backup & DR",
        "Azure SQL Database",
        "App Services & Web Hosting",
        "Monitoring, Compliance & Cost Management"
      ],
      icon: "cloud-check"
    },
    {
      title: "Amazon Web Services (AWS)",
      features: [
        "EC2 VM Setup",
        "S3 Bucket Configuration",
        "IAM & VPC Networking",
        "Lambda Serverless",
        "RDS Databases",
        "Cost Management, Auto Scaling"
      ],
      icon: "cloud-haze2"
    },
    {
      title: "Google Cloud Platform (GCP)",
      features: [
        "Compute Engine",
        "Cloud Storage",
        "GKE / Kubernetes",
        "IAM & Firewall Rules",
        "Cloud Functions",
        "Logging, Monitoring & DR Planning"
      ],
      icon: "google"
    }
  ];

  const benefits = [
    "Security & Compliance",
    "Centralized Cloud Management",
    "Proactive Monitoring",
    "Business Scalability",
    "End-to-End Support"
  ];

  return (
    <>
      <Hero
        eyebrow="Enterprise Cloud"
        title="Modern Cloud"
        highlight="Infrastructure"
        description="We offer comprehensive cloud solutions across Office 365, Microsoft Azure, Amazon Web Services (AWS), and Google Cloud Platform (GCP). From deployment to security, we deliver scalable and efficient cloud ecosystems."
      >
        <Image 
          src="/images/Cloud Infrastructure Design & Deployment.png" 
          alt="Cloud Infrastructure" 
          width={600} 
          height={400} 
          className="rounded-4 shadow-lg border border-white-10 mt-5"
        />
      </Hero>

      <section className="mirai-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">Cloud <span className="text-gradient">Solutions</span></h2>
            <div className="mirai-hr mx-auto" />
          </div>

          <div className="row g-4 justify-content-center">
            {cloudPlatforms.map((p) => (
              <div key={p.title} className="col-lg-6 col-xl-3">
                <div className="mirai-glass p-4 h-100 border-white-10">
                  <div className="mirai-icon mb-4" style={{ background: "rgba(79, 140, 255, 0.1)", color: "#4F8CFF" }}>
                    <i className={`bi bi-${p.icon}`} />
                  </div>
                  <h3 className="h6 fw-bold mb-4" style={{ minHeight: "2.5rem" }}>{p.title}</h3>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                    {p.features.map(f => (
                      <li key={f} className="d-flex gap-2 small text-muted-mirai">
                        <i className="bi bi-check2 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-glass p-5 text-center">
            <h2 className="h3 mb-5">Enterprise <span className="text-gradient">Benefits</span></h2>
            <div className="row g-4 justify-content-center">
              {benefits.map(b => (
                <div key={b} className="col-md-auto">
                  <div className="d-flex align-items-center gap-2 px-4 py-3 rounded-pill bg-white-5 border border-white-10">
                    <i className="bi bi-shield-check text-primary" />
                    <span className="fw-medium small">{b}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container mt-5 mb-5">
        <CtaBanner 
          title="Ready to Migrate to the Cloud?" 
          description="Book a free cloud readiness assessment with our certified engineers today."
          buttonLabel="Get Consultation" 
        />
      </div>
    </>
  );
}
