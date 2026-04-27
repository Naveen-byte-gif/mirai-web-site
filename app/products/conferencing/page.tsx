import Image from "next/image";
import Hero from "@/components/Hero";
import CtaBanner from "@/components/CtaBanner";

export default function ConferencingPage() {
  const brands = [
    { name: "Logitech", model: "Rally Bar / MeetUp", desc: "Premium video bars and modular systems for rooms of all sizes." },
    { name: "Poly", model: "Studio Series", desc: "Legendary audio and video performance for focused collaboration." },
    { name: "Yealink", model: "MVC / ZVC Series", desc: "Certified Microsoft Teams and Zoom Room hardware solutions." },
    { name: "Zoom", model: "Zoom Rooms", desc: "Software-defined room experience for seamless hybrid meetings." }
  ];

  const features = [
    { title: "One-Touch Join", desc: "Start meetings instantly with a single tap on the room controller." },
    { title: "AI Noise Cancellation", desc: "Block out background noise for crystal clear audio communication." },
    { title: "Auto-Framing", desc: "Smart cameras that automatically frame and track active speakers." },
    { title: "Dual Screen Support", desc: "Optimised layouts for content sharing and gallery views." }
  ];

  return (
    <>
      <Hero
        eyebrow="Collaboration"
        title="Hybrid Work"
        highlight="Conferencing"
        description="Bridge the gap between physical and remote teams with crystal-clear audio and 4K video solutions."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="mb-4">Seamless <span className="text-gradient">Collaboration</span></h2>
              <p className="text-muted-mirai mb-5">
                We design meeting spaces that work for everyone, whether they are in the room or working remotely. Our conferencing solutions are certified for Teams, Zoom, and Google Meet.
              </p>
              <div className="row g-4 mb-5">
                {features.map(f => (
                  <div key={f.title} className="col-sm-6">
                    <div className="d-flex gap-3">
                      <div className="text-primary"><i className="bi bi-camera-reels" /></div>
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
                  src="/images/VoIP Phone Systems1.jpg" 
                  alt="Video Conferencing" 
                  width={600}
                  height={350}
                  className="img-fluid rounded-4"
                  style={{ objectFit: "cover", width: "100%" }}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mirai-glass p-4 p-md-5">
                <h3 className="h5 mb-4">Collaboration Partners</h3>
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
          title="Upgrade Your Boardroom" 
          description="Schedule a demo of our latest Zoom and Teams Room solutions."
          buttonLabel="Request Demo" 
        />
      </div>
    </>
  );
}

