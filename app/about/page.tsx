import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us — Mirai Cloud IT Services",
  description:
    "Mirai Cloud IT Services is a fast-growing IT solutions company based in Hyderabad, delivering advanced cloud, cybersecurity, and managed IT services.",
  openGraph: { 
    title: "About Mirai Cloud IT Services", 
    description: "Empowering organizations through secure, scalable, and intelligent IT solutions." 
  },
};

const whatWeDo = [
  { icon: "cloud-check", title: "Cloud Solutions", description: "AWS, Azure, GCP architecture and migration." },
  { icon: "shield-lock", title: "Cybersecurity", description: "Firewall protection and data security compliance." },
  { icon: "diagram-3", title: "Networking", description: "Advanced infrastructure and networking solutions." },
  { icon: "camera-video", title: "CCTV & Surveillance", description: "Secure monitoring and surveillance systems." },
  { icon: "headset", title: "Managed IT Services", description: "Reliable AMC support and system maintenance." },
  { icon: "chat-dots", title: "Business Communication", description: "Tools for collaboration and seamless communication." },
];

const industries = [
  { icon: "mortarboard", name: "Schools & Colleges" },
  { icon: "shop", name: "Small & Medium Businesses" },
  { icon: "hospital", name: "Healthcare & Clinics" },
  { icon: "bank", name: "Financial Services" },
  { icon: "rocket-takeoff", name: "Startups & Tech Companies" },
];

const whyUs = [
  { icon: "patch-check", title: "Certified Engineers", description: "Experienced IT professionals at your service." },
  { icon: "clock-history", title: "24/7 Support", description: "Fast and reliable assistance whenever you need it." },
  { icon: "graph-up-arrow", title: "Future-Ready", description: "Scalable solutions that grow with your business." },
  { icon: "wallet2", title: "Budget-Friendly", description: "Premium IT packages tailored to your budget." },
  { icon: "safe", title: "Data Security", description: "Strong focus on compliance and data protection." },
  { icon: "cpu", title: "Custom Architecture", description: "Tailored cloud and security infrastructure." },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="Who We Are"
        title="Your Strategic"
        highlight="Technology Partner"
        description="Mirai Cloud IT Services is a fast-growing IT solutions company based in Hyderabad, delivering advanced cloud infrastructure, cybersecurity, networking, and managed IT services to businesses across India."
        compact
      />

      {/* Intro Section */}
      <section className="mirai-section pt-0">
        <div className="container">
          <div className="mirai-glass p-4 p-md-5 mirai-reveal">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <h2 className="mb-4" style={{ fontSize: "2rem" }}>Empowering Businesses with Modern Tech</h2>
                <p className="text-muted-mirai fs-5 mb-4">
                  We help organizations in Hyderabad, Miyapur, Kukatpally, and across India adopt modern technology, 
                  improve operational efficiency, and stay secure in an increasingly digital world.
                </p>
                <p className="text-muted-mirai mb-0">
                  Our approach is simple—understand your business, design the right IT strategy, 
                  and deliver scalable solutions that grow with you.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="p-4 border-white-10 bg-white-5 rounded-4 h-100">
                  <h4 className="text-gradient mb-3">Our Core Philosophy</h4>
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    <li className="d-flex gap-3">
                      <i className="bi bi-check-circle-fill text-primary" />
                      <span className="text-muted-mirai">Understand your business context</span>
                    </li>
                    <li className="d-flex gap-3">
                      <i className="bi bi-check-circle-fill text-primary" />
                      <span className="text-muted-mirai">Design scalable IT strategies</span>
                    </li>
                    <li className="d-flex gap-3">
                      <i className="bi bi-check-circle-fill text-primary" />
                      <span className="text-muted-mirai">Deliver secure & intelligent solutions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="mirai-card h-100 mirai-reveal">
                <div className="mirai-icon">
                  <i className="bi bi-eye" style={{ fontSize: "1.4rem" }} />
                </div>
                <h2 className="h4 mb-3">Our Vision</h2>
                <p className="text-muted-mirai mb-0">
                  To be a trusted technology partner, empowering organizations through secure, 
                  scalable, and intelligent IT solutions that shape a digitally connected future.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="mirai-card h-100 mirai-reveal">
                <div className="mirai-icon">
                  <i className="bi bi-bullseye" style={{ fontSize: "1.4rem" }} />
                </div>
                <h2 className="h4 mb-3">Our Mission</h2>
                <p className="text-muted-mirai mb-4">
                  To deliver reliable, secure, and customized IT solutions that help businesses, 
                  educational institutions, and enterprises:
                </p>
                <div className="row g-3">
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-dash-lg text-primary" />
                      <span className="small text-muted-mirai">Simplify operations</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-dash-lg text-primary" />
                      <span className="small text-muted-mirai">Improve productivity</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-dash-lg text-primary" />
                      <span className="small text-muted-mirai">Enhance cybersecurity</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-dash-lg text-primary" />
                      <span className="small text-muted-mirai">Scale with confidence</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Expertise</span>
            <h2 className="mt-2">What We Do</h2>
            <p className="text-muted-mirai mx-auto" style={{ maxWidth: "600px" }}>
              We specialize in providing end-to-end IT solutions designed for modern enterprise needs.
            </p>
          </div>
          <div className="row g-4">
            {whatWeDo.map((item, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <ServiceCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Verticals</span>
            <h2 className="mt-2">Industries We Serve</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {industries.map((industry, idx) => (
              <div key={idx} className="col-6 col-md-4 col-lg">
                <div className="mirai-glass p-4 text-center h-100 mirai-reveal">
                  <i className={`bi bi-${industry.icon} text-primary fs-3 mb-3 d-block`} />
                  <h6 className="mb-0">{industry.name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mirai-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Advantage</span>
            <h2 className="mt-2">Why Choose Mirai</h2>
            <p className="text-muted-mirai mx-auto" style={{ maxWidth: "600px" }}>
              Mirai Cloud IT Services is more than just an IT provider—we are your technology growth partner.
            </p>
          </div>
          <div className="row g-4">
            {whyUs.map((item, idx) => (
              <div key={idx} className="col-md-6 col-lg-4">
                <ServiceCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Brands We Trust */}
      <section className="mirai-section mirai-section-muted">
        <div className="container">
          <div className="text-center mb-5">
            <span className="mirai-eyebrow">Our Partners</span>
            <h2 className="mt-2">Brands We Trust</h2>
          </div>
          <div className="row g-4 align-items-center justify-content-center">
            {[
              { img: "Our Trusted Brands Sophos.png",     name: "Sophos" },
              { img: "Our Trusted Brands barracuda.png",  name: "Barracuda" },
              { img: "Our Trusted Brands checkpoint.png", name: "Check Point" },
              { img: "Our Trusted Brands sonicwall.png",  name: "SonicWall" },
              { img: "Our Trusted Brandsfortinet.png",    name: "Fortinet" },
              { img: "Our Trusted Brandsubiquit.png",     name: "Ubiquiti" },
              { img: "Microsoft Azure Cloud Services.png",name: "Azure" },
              { img: "Amazon Web Services (AWS).png",     name: "AWS" },
              { img: "Google Cloud Platform (GCP).png",   name: "GCP" },
            ].map(({ img, name }) => (
              <div key={img} className="col-4 col-md-3 col-lg-2">
                <div className="mirai-glass p-3 text-center h-100 d-flex flex-column align-items-center justify-content-center gap-2 mirai-reveal">
                  <img
                    src={`/images/${img}`}
                    alt={name}
                    style={{ height: "40px", width: "auto", maxWidth: "100%", objectFit: "contain", filter: "brightness(1.5)" }}
                  />
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--mirai-text-muted)" }}>
                    {name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner 
        title="Get Your Free IT Consultation Today" 
        buttonLabel="Book Free Consultation" 
      />
    </>
  );
}
