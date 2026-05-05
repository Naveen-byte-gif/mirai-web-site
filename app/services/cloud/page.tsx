import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Cloud Solutions Company in India | Cloud Migration Services Hyderabad",
  description:
    "Mirai is a leading cloud solutions company in India, offering expert cloud migration services in Hyderabad and affordable cloud solutions for startups India, including benefits of cloud backup for small business.",
  keywords: [
    "Cloud solutions company in India",
    "Cloud migration services Hyderabad",
    "AWS cloud consulting services India",
    "Azure cloud services provider Hyderabad",
    "Google Cloud services company India",
    "Cloud backup solutions for business",
    "Cloud infrastructure management services",
    "Hybrid cloud solutions provider",
    "affordable cloud solutions for startups India",
    "benefits of cloud backup for small business",
  ],
  openGraph: {
    title: "Cloud Solutions Company in India — Mirai Cloud IT Services",
    description: "Expert Cloud Migration, Consulting & Infrastructure Management for Businesses.",
  },
};

const cloudServices = [
  {
    image: "/images/Cloud Infrastructure Design & Deployment.png",
    title: "Cloud Infrastructure Design & Deployment",
    description: "Build a secure, scalable, and high-performance cloud environment tailored to your business.",
    features: [
      "Cloud architecture planning & deployment",
      "Auto-scaling infrastructure for performance",
      "High availability & disaster-ready systems",
      "Optimized storage & network design"
    ]
  },
  {
    image: "/images/Data Backup, Disaster Recovery & Replication.png",
    title: "Data Backup, Disaster Recovery & Replication",
    description: "Ensure zero data loss and business continuity with enterprise-grade backup solutions.",
    features: [
      "Automated cloud backups with versioning",
      "Geo-redundant replication across regions",
      "Disaster recovery planning & failover systems",
      "Business continuity solutions"
    ]
  },
  {
    image: "/images/Hybrid & Private Cloud Solutions.png",
    title: "Hybrid & Private Cloud Solutions",
    description: "Seamlessly integrate on-premises infrastructure with cloud platforms.",
    features: [
      "Hybrid cloud architecture",
      "Secure private cloud environments",
      "Real-time data synchronization",
      "Workload portability & flexibility"
    ]
  },
  {
    image: "/images/Cloud Email Hosting Solutions.png",
    title: "Cloud Email Hosting Solutions",
    description: "Professional business email with high security and reliability.",
    features: [
      "Microsoft 365 & Google Workspace setup",
      "Custom domain email hosting",
      "Spam protection & email encryption",
      "99.99% uptime guarantee"
    ]
  },
  {
    image: "/images/Cloud Storage & File Sharing.png",
    title: "Cloud Storage & File Sharing",
    description: "Secure, scalable, and accessible cloud file storage solutions.",
    features: [
      "Anywhere access (mobile/web/desktop)",
      "Version control & backup",
      "Role-based access & permissions",
      "Secure file sharing"
    ]
  },
  {
    image: "/images/Cloud Monitoring & Cost Optimization.png",
    title: "Cloud Monitoring & Cost Optimization",
    description: "Maximize performance while reducing costs through intelligent analytics.",
    features: [
      "Real-time cloud monitoring",
      "Performance analytics & optimization",
      "Auto-scaling recommendations",
      "Budget tracking & cost control"
    ]
  }
];

const faqs = [
  {
    q: "Is cloud computing secure for businesses?",
    a: "Yes, we implement advanced security, encryption, and compliance measures to ensure your data is fully protected."
  },
  {
    q: "Can you migrate my existing system to the cloud?",
    a: "Yes, we provide seamless cloud migration with zero downtime."
  },
  {
    q: "Do you provide 24/7 support?",
    a: "Yes, we offer round-the-clock cloud monitoring and support services."
  },
  {
    q: "Which cloud platforms do you support?",
    a: "We work with AWS, Microsoft Azure, and Google Cloud Platform."
  }
];

export default function CloudPage() {
  return (
    <>
      <Hero
        eyebrow="Modern Infrastructure"
        title="Cloud Services in Hyderabad –"
        highlight="Secure & Scalable"
        description="Transform your business with advanced cloud computing services in Hyderabad, Miyapur, and across India. We deliver AWS, Azure, and Google Cloud solutions tailored for performance, security, and growth."
        compact
      />

      {/* Cloud Services Grid */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Our Offerings</span>
            <h2 className="mt-2">Comprehensive Cloud Solutions</h2>
          </div>
          <div className="row g-4">
            {cloudServices.map((service, idx) => (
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

      {/* Expertise Section */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="mirai-glass p-4 p-md-5 mirai-reveal">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="mirai-eyebrow">Expertise</span>
                <h2 className="mt-3 mb-4">Deep Technical Proficiency</h2>
                <p className="text-muted-mirai mb-4">
                  We specialize in delivering performance, security, and scalability through modern cloud practices.
                </p>
                <div className="row g-3">
                  {[
                    "Multi-Cloud Environments (AWS, Azure, GCP)",
                    "Cloud Migration & Modernization",
                    "Enterprise Security & Compliance",
                    "DevOps, CI/CD & Automation",
                    "Terraform, PowerShell, Ansible",
                    "Cloud-native & SRE Practices"
                  ].map((item, idx) => (
                    <div key={idx} className="col-md-6">
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-patch-check-fill text-primary" />
                        <span className="small text-muted-mirai">{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="position-relative">
                  <div className="mirai-blob mirai-blob-1" />
                  <div className="mirai-glass p-4 text-center">
                    <h4 className="text-gradient display-5 fw-bold mb-2">99.9%</h4>
                    <p className="text-muted-mirai mb-0">Uptime & Reliability Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Common Questions</span>
            <h2 className="mt-2">Cloud FAQ</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion accordion-flush" id="cloudFaq">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="accordion-item bg-transparent border-white-10 mb-3 rounded-4 overflow-hidden mirai-reveal">
                    <h2 className="accordion-header">
                      <button 
                        className="accordion-button collapsed bg-transparent text-white border-0 py-3 px-4 shadow-none" 
                        type="button" 
                        data-bs-toggle="collapse" 
                        data-bs-target={`#faq-${idx}`}
                      >
                        {faq.q}
                      </button>
                    </h2>
                    <div id={`faq-${idx}`} className="accordion-collapse collapse" data-bs-parent="#cloudFaq">
                      <div className="accordion-body text-muted-mirai px-4 pb-4">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-cta mirai-reveal">
            <h2 className="display-6 fw-bold mb-3">Ready to Move Your Business to the Cloud?</h2>
            <p className="fs-5 text-white-50 mb-4 mx-auto" style={{ maxWidth: "700px" }}>
              Get a Free Cloud Readiness Assessment in Hyderabad. Transform your operations with our expert guidance.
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
