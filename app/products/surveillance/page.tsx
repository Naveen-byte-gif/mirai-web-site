import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function SurveillancePage() {
  const brands = [
    { name: "Hikvision", model: "ColorVu & AcuSense", desc: "Crystal clear night vision and AI human/vehicle detection." },
    { name: "Dahua", model: "WizMind Series", desc: "Advanced video metadata and deep learning surveillance." },
    { name: "Axis", model: "Fixed & PTZ Domes", desc: "The gold standard for high-security, network-native IP video." },
    { name: "Bosch", model: "Inteox Platform", desc: "Open-source video analytics and industrial-grade reliability." }
  ];

  const features = [
    { title: "AI Analytics", desc: "Real-time face recognition, loitering detection, and crowd counting." },
    { title: "Hybrid Cloud Storage", desc: "Local NVR backup with secure off-site cloud video management." },
    { title: "Thermal Imaging", desc: "Industrial heat monitoring and early fire detection systems." },
    { title: "Mobile Monitoring", desc: "Monitor all your locations from anywhere with secure mobile apps." }
  ];

  return (
    <>
      <Hero
        eyebrow="Physical Security"
        title="AI-Powered"
        highlight="Surveillance"
        description="Monitor your assets with smart IP cameras and video analytics that provide total visibility, 24/7."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Intelligent <span className="text-gradient">Vision</span></h2>
              <p className="text-muted-mirai mb-5">
                Surveillance is no longer just about recording video. We deploy intelligent vision systems that alert you to incidents before they happen, using AI to filter out false alarms and identify real threats.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-camera-video" /></div>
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
                  src="/images/Surveillance Systems (CCTV)1.png" 
                  alt="Surveillance Systems" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Security Ecosystem</h3>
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
          title="Secure Your Premises" 
          description="Book a site visit for a custom surveillance design tailored to your facility's layout."
          buttonLabel="Book Site Visit" 
        />
      </div>
    </>
  );
}

