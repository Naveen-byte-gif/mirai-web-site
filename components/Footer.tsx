import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mirai-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <Link href="/" className="mirai-logo">
              <span className="mirai-logo-mark">
                <i className="bi bi-stars" style={{ fontSize: "1.1rem" }} />
              </span>
              Mirai
            </Link>
            <p className="text-muted-mirai mt-3" style={{ maxWidth: 320 }}>
              Future-ready IT systems — cloud, security and digital
              infrastructure for modern businesses.
            </p>
            <div className="mt-3">
              <a href="https://wa.me/919100218218" target="_blank" rel="noopener noreferrer" className="mirai-social" aria-label="WhatsApp"><i className="bi bi-whatsapp" /></a>
              <a href="#" className="mirai-social" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
              <a href="#" className="mirai-social" aria-label="Instagram"><i className="bi bi-instagram" /></a>
              <a href="#" className="mirai-social" aria-label="Facebook"><i className="bi bi-facebook" /></a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6>Company</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h6>Services</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link href="/services/cloud">Cloud</Link></li>
              <li><Link href="/services/security">Security</Link></li>
              <li><Link href="/services/networking">Networking</Link></li>
              <li><Link href="/services/data-center">Data Center</Link></li>
            </ul>
          </div>

          <div className="col-12 col-lg-4">
            <h6>Reach Us</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 text-muted-mirai">
              <li>
                <i className="bi bi-telephone me-2 text-primary" />
                <a href="tel:+919100218218" className="text-muted-mirai">+91 91002 18218</a>
              </li>
              <li>
                <i className="bi bi-envelope me-2 text-primary" />
                <a href="mailto:info@miraiclouditservices.com" className="text-muted-mirai">info@miraiclouditservices.com</a>
              </li>
              <li>
                <i className="bi bi-envelope-at me-2 text-primary" />
                <a href="mailto:sales@miraiclouditservices.com" className="text-muted-mirai">sales@miraiclouditservices.com</a>
              </li>
              <li>
                <i className="bi bi-geo-alt me-2 text-primary" />
                Miyapur, Hyderabad, Telangana 500049
              </li>
            </ul>
          </div>
        </div>

        <hr className="mt-5" style={{ borderColor: "var(--mirai-border)" }} />
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-subtle">
          <p className="mb-0">© {new Date().getFullYear()} Mirai Technologies. All rights reserved.</p>
          <p className="mb-0">Built for performance · SEO-optimised · Hyderabad, India</p>
        </div>
      </div>
    </footer>
  );
}
