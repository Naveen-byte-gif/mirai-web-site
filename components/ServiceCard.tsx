interface ServiceCardProps {
  icon: string; // bootstrap-icon name, e.g. "cloud"
  title: string;
  description?: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="mirai-card mirai-reveal">
      <div className="mirai-icon">
        <i className={`bi bi-${icon}`} style={{ fontSize: "1.4rem" }} />
      </div>
      <h3 className="fw-semibold mb-2" style={{ fontSize: "1.15rem" }}>{title}</h3>
      {description && <p className="text-muted-mirai mb-0 small">{description}</p>}
    </div>
  );
}
