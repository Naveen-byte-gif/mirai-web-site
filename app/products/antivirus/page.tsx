import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function AntivirusPage() {
  const brands = [
    { name: "CrowdStrike", model: "Falcon Platform", desc: "Industry leader in cloud-native endpoint protection and XDR." },
    { name: "SentinelOne", model: "Singularity XDR", desc: "AI-powered prevention, detection, and response across the enterprise." },
    { name: "Bitdefender", model: "GravityZone", desc: "Top-rated security for physical, virtual, and cloud environments." },
    { name: "Kaspersky", model: "Endpoint Security", desc: "Next-gen protection against the most advanced cyber threats." }
  ];

  const features = [
    { title: "Ransomware Protection", desc: "Behavioural analysis to block encryption attempts in real-time." },
    { title: "EDR Capabilities", desc: "Endpoint Detection and Response for deep forensic visibility." },
    { title: "Zero-Trust Ready", desc: "Seamless integration with zero-trust network access frameworks." },
    { title: "Automated Remediation", desc: "Self-healing endpoints that rollback malicious changes instantly." }
  ];

  return (
    <>
      <Hero
        eyebrow="Endpoint Protection"
        title="Next-Gen"
        highlight="Antivirus & EDR"
        description="Shield your endpoints from sophisticated malware, ransomware, and fileless attacks with AI-powered protection."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Intelligent <span className="text-gradient">Threat Defense</span></h2>
              <p className="text-muted-mirai mb-5">
                Modern threats bypass traditional antivirus. We deploy cloud-native EDR and XDR solutions that use artificial intelligence to detect and stop attackers before they can establish a foothold.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-shield-check" /></div>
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
                  src="/images/Endpoint Protection & Antivirus.png" 
                  alt="Endpoint Protection" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Strategic Security Partners</h3>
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

      <div className="container mb-5">
        <CtaBanner 
          title="Protect Your Fleet" 
          description="Get a 30-day trial of our top-tier EDR solutions for your enterprise endpoints."
          buttonLabel="Request Trial" 
        />
      </div>
    </>
  );
}

