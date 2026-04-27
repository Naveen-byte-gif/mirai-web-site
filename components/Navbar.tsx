"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];
const services = [
  { href: "/services/cloud", label: "Cloud Solutions" },
  { href: "/services/networking", label: "Networking" },
  { href: "/services/security", label: "Cybersecurity" },
  { href: "/services/data-center", label: "Data Center" },
];
const tailLinks = [
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".mirai-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className={`mirai-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container d-flex align-items-center justify-content-between">
        <Link href="/" className="mirai-logo">
          <span className="mirai-logo-mark">
            <i className="bi bi-stars" style={{ fontSize: "1.1rem" }} />
          </span>
          Mirai
        </Link>

        {/* Desktop nav */}
        <div className="d-none d-lg-flex align-items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${isActive(l.href) ? "active" : ""}`}
            >
              {l.label}
            </Link>
          ))}

          <div className="dropdown">
            <button
              className="nav-link border-0 bg-transparent dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Services
            </button>
            <ul className="dropdown-menu mirai-glass-strong border-0">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="dropdown-item text-light">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="dropdown">
            <button
              className={`nav-link border-0 bg-transparent dropdown-toggle ${isActive("/products") ? "active" : ""}`}
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Products
            </button>
            <ul className="dropdown-menu mirai-glass-strong border-0">
              <li><Link href="/products" className="dropdown-item">All Products</Link></li>
              <li><hr className="dropdown-divider opacity-10" /></li>
              <li><Link href="/products/firewalls" className="dropdown-item">Firewalls</Link></li>
              <li><Link href="/products/antivirus" className="dropdown-item">Antivirus</Link></li>
              <li><Link href="/products/networking" className="dropdown-item">Networking</Link></li>
              <li><Link href="/products/surveillance" className="dropdown-item">Surveillance</Link></li>
              <li><Link href="/products/conferencing" className="dropdown-item">Conferencing</Link></li>
              <li><Link href="/products/software" className="dropdown-item">Software</Link></li>
            </ul>
          </div>

          <div className="dropdown">
            <button
              className={`nav-link border-0 bg-transparent dropdown-toggle ${isActive("/solutions") ? "active" : ""}`}
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Solutions
            </button>
            <ul className="dropdown-menu mirai-glass-strong border-0">
              <li><Link href="/solutions/cloud" className="dropdown-item">Cloud Solutions</Link></li>
              <li><Link href="/solutions/software" className="dropdown-item">Software Solutions</Link></li>
              <li><Link href="/solutions/connectivity" className="dropdown-item">Business Connectivity & Backup</Link></li>
              <li><Link href="/solutions/web-dev" className="dropdown-item">Website Development</Link></li>
            </ul>
          </div>

          <Link href="/contact" className={`nav-link ${isActive("/contact") ? "active" : ""}`}>
            Contact
          </Link>

          <Link href="/contact" className="btn btn-mirai ms-3">
            Get Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="btn btn-link text-light d-lg-none p-0"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-list"} fs-4`} />
        </button>
      </div>

      {open && (
        <div className="d-lg-none mirai-glass-strong border-top mt-3">
          <div className="container py-3 d-flex flex-column gap-2">
            {[...navLinks, ...services, ...tailLinks].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn btn-mirai mt-2"
              onClick={() => setOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}

      <BootstrapJs />
    </nav>
  );
}

function BootstrapJs() {
  useEffect(() => {
    // Lazy-load Bootstrap JS bundle for dropdown
    import("bootstrap/dist/js/bootstrap.bundle.min.js").catch(() => {});
  }, []);
  return null;
}
