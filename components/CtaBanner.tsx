import Link from "next/link";

interface CtaBannerProps {
  title: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export default function CtaBanner({
  title,
  description,
  buttonLabel = "Book Consultation",
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section className="mirai-section">
      <div className="container">
        <div className="mirai-cta mirai-reveal">
          <div className="position-relative">
            <h2 className="mb-3">{title}</h2>
            {description && (
              <p className="mx-auto mb-4" style={{ maxWidth: 520, opacity: 0.9 }}>
                {description}
              </p>
            )}
            <Link
              href={href}
              className="btn btn-light px-4 py-2 fw-semibold"
              style={{ borderRadius: "0.625rem" }}
            >
              {buttonLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
