"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { SITE_CONFIG } from "@/data/portfolio";

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_REGEX.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (subject.trim().length < 2) next.subject = "Please enter a subject.";
    if (message.trim().length < 5)
      next.message = "Please write at least 5 characters.";
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setStatus({
          type: "error",
          text:
            data?.error ??
            `Could not send message. Please email directly at ${SITE_CONFIG.email}.`,
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message ?? "Message sent successfully!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        text: `Network error while sending. Please email directly at ${SITE_CONFIG.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">05 / Get In Touch</span>
          <h2 className="section-heading">
            Let&apos;s build something{" "}
            <span className="red-text">extraordinary</span>.
          </h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="section-lead">
              Open to internships, full-stack roles, and collaborative projects.
              Reach out directly via email, phone, or LinkedIn and I&apos;ll get
              back to you promptly.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="contact-meta-value"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(SITE_CONFIG.email, "email")}
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check size={14} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">Mobile</div>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="contact-meta-value"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(SITE_CONFIG.phone, "phone")}
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check size={14} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">Location</div>
                    <div className="contact-meta-value">
                      {SITE_CONFIG.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-socials">
              <span className="hero-social-label">Links</span>
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href={SITE_CONFIG.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Portfolio"
              >
                <Globe size={18} />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your Name"
                  className={`form-input${errors.name ? " is-invalid" : ""}`}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className={`form-input${errors.email ? " is-invalid" : ""}`}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Project / Subject</label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject)
                    setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Internship / Full-stack project"
                className={`form-input${errors.subject ? " is-invalid" : ""}`}
              />
              {errors.subject && (
                <span className="form-error">{errors.subject}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about your role, project, or idea..."
                className={`form-textarea${errors.message ? " is-invalid" : ""}`}
              />
              {errors.message && (
                <span className="form-error">{errors.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
              style={{
                alignSelf: "flex-start",
                opacity: submitting ? 0.78 : 1,
                cursor: submitting ? "wait" : "pointer",
              }}
            >
              {submitting ? (
                <>
                  Sending... <Loader2 size={16} className="spin" />
                </>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>

            {status && (
              <div
                className={`form-status${status.type === "error" ? " is-error" : " is-success"}`}
                role="status"
              >
                {status.type === "error" ? (
                  <AlertCircle
                    size={18}
                    color="#ff4d67"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                ) : (
                  <CheckCircle2
                    size={18}
                    color="#22c55e"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                )}
                <span>{status.text}</span>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
