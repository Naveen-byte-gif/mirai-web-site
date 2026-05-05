interface ServiceCardProps {
  icon: string; // bootstrap-icon name, e.g. "cloud"
  title: string;
  description?: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="service-card-modern mirai-reveal">
      <div className="service-icon-box">
        <i className={`bi bi-${icon}`} style={{ fontSize: "1.5rem" }} />
      </div>
      <h3 className="fw-bold mb-3" style={{ fontSize: "1.25rem" }}>{title}</h3>
      {description && (
        <p className="text-muted-mirai mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
          {description}
        </p>
      )}
      <div className="learn-more-link">
        Learn More <i className="bi bi-arrow-right" />
      </div>
    </div>
  );
}
