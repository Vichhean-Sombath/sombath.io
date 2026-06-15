"use client";

import { useState } from "react";
import CornerDecorations from "./CornerDecorations";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`modal-backdrop ${isOpen ? "open" : ""}`} onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose}>×</button>
        <h3 className="modal-title">Get in Touch</h3>
        <p className="modal-subtitle">Send a message directly to my Telegram.</p>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-field">
            <label className="modal-label">Full Name</label>
            <input name="fullName" value={formData.fullName} onChange={handleChange} required className="modal-input" placeholder="John Doe" />
          </div>
          <div className="modal-field">
            <label className="modal-label">Email</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} required className="modal-input" placeholder="john@example.com" />
          </div>
          <div className="modal-field">
            <label className="modal-label">Phone</label>
            <input name="phone" type="tel" value={formData.phone} onChange={handleChange} className="modal-input" placeholder="+855 12 345 678" />
          </div>
          <div className="modal-field">
            <label className="modal-label">Subject</label>
            <input name="subject" value={formData.subject} onChange={handleChange} required className="modal-input" placeholder="Project inquiry" />
          </div>
          <div className="modal-field">
            <label className="modal-label">Message</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required className="modal-textarea" placeholder="Tell me about your project..." />
          </div>
          <div className="modal-submit">
            <button type="submit" disabled={submitting} className="btn-corners relative" style={{ width: "100%" }}>
              <CornerDecorations />
              <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
            </button>
          </div>
          {status === "success" && <p className="modal-status success">Message sent successfully.</p>}
          {status === "error" && <p className="modal-status error">Failed to send. Please try again.</p>}
        </form>
      </div>
    </div>
  );
}
