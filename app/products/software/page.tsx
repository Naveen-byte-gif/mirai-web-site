import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function SoftwarePage() {
  const brands = [
    { name: "Microsoft 365", model: "Enterprise E3/E5", desc: "The gold standard for cloud productivity, collaboration, and security." },
    { name: "Adobe", model: "Creative Cloud", desc: "Industry-leading creative tools for design, video, and photography." },
    { name: "Autodesk", model: "AutoCAD & Revit", desc: "Advanced design software for architecture, engineering, and construction." },
    { name: "Google Workspace", model: "Enterprise", desc: "Cloud-native collaboration and communication for modern teams." }
  ];

  const features = [
    { title: "Licensing Compliance", desc: "Expert guidance to ensure your business remains fully compliant and audit-ready." },
    { title: "Volume Discounts", desc: "Leverage our partner status to secure the best pricing for your enterprise seats." },
    { title: "Migration Services", desc: "Seamless transition of data and workflows to new software platforms." },
    { title: "Ongoing Support", desc: "Priority support for your critical enterprise software applications." }
  ];

  return (
    <>
      <Hero
        eyebrow="Licensing"
        title="Enterprise"
        highlight="Software"
        description="Empower your workforce with the best-in-class productivity and design software through our authorised licensing."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Powering <span className="text-gradient">Productivity</span></h2>
              <p className="text-muted-mirai mb-5">
                Software is the engine of your business. We help you choose, procure, and manage the right licensing models to ensure your team has the tools they need to succeed while keeping costs under control.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-box-seam" /></div>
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
                  src="/images/Office 365 (Microsoft 365) Services.png" 
                  alt="Enterprise Software" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Authorised Licensing Partners</h3>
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
          title="Optimise Your Licensing" 
          description="Talk to our experts to find the most cost-effective licensing model for your business."
          buttonLabel="Request Licensing Audit" 
        />
      </div>
    </>
  );
}

