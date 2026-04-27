"use client";

import { useState } from "react";
import Hero from "@/components/Hero";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
      setDone(true);
      setTimeout(() => setDone(false), 4000);
    }, 700);
  };

  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Let's Build"
        highlight="Something Powerful"
        description="Have a project in mind? Send us a message — our team typically responds within one business day."
        compact
      />

      <section className="mirai-section">
        <div className="container">
          <div className="row g-4">
            {/* Side panel */}
            <div className="col-lg-4 d-flex flex-column gap-3">
              <InfoBlock icon="telephone" title="Phone" value="+91 91002 18218" href="tel:+919100218218" />
              <InfoBlock icon="envelope" title="Support" value="info@miraiclouditservices.com" href="mailto:info@miraiclouditservices.com" />
              <InfoBlock icon="envelope-at" title="Sales" value="sales@miraiclouditservices.com" href="mailto:sales@miraiclouditservices.com" />
              <InfoBlock icon="geo-alt" title="Location" value="Miyapur, Hyderabad, Telangana 500049" />
            </div>

            {/* Form */}
            <div className="col-lg-8">
              <form onSubmit={onSubmit} className="mirai-glass p-4 p-md-5">
                <div className="row g-3">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" type="tel" />
                  <Field label="Company" name="company" />
                </div>
                <div className="mt-3">
                  <label className="form-label small text-muted-mirai">Message *</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="form-control mirai-input"
                    placeholder="Tell us about your requirement..."
                  />
                </div>
                <button type="submit" className="btn btn-mirai mt-4" disabled={submitting}>
                  {submitting ? "Sending..." : "Send Message"}
                </button>
                {done && (
                  <p className="mt-3 small" style={{ color: "#79FFC2" }}>
                    <i className="bi bi-check-circle me-1" />
                    Thanks! We&apos;ll get back to you within 1 business day.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label, name, type = "text", required,
}: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div className="col-sm-6">
      <label className="form-label small text-muted-mirai">
        {label}{required && " *"}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="form-control mirai-input"
      />
    </div>
  );
}

function InfoBlock({
  icon, title, value, href,
}: { icon: string; title: string; value: string; href?: string }) {
  const inner = (
    <div className="mirai-glass p-3 d-flex gap-3 align-items-start">
      <div className="mirai-icon mb-0" style={{ width: 44, height: 44 }}>
        <i className={`bi bi-${icon}`} />
      </div>
      <div>
        <p className="mirai-eyebrow mb-1" style={{ fontSize: "0.65rem" }}>{title}</p>
        <p className="mb-0 fw-medium">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="text-decoration-none text-light">{inner}</a> : inner;
}
