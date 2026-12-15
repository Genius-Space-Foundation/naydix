"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send } from "lucide-react";
import { services, getService } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import { track } from "@/lib/analytics";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") ?? "";
  const validPreselected = getService(preselected) ? preselected : "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(validPreselected);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter your name.");
      return;
    }
    if (message.trim().length < 5) {
      setError("Tell us a little about what you need.");
      return;
    }
    setError("");

    const serviceName = getService(service)?.name;
    const lines = [
      `Hello NayDix Lit Makeover. My name is ${name.trim()}.`,
      serviceName ? `I am interested in: ${serviceName}.` : "",
      phone.trim() ? `My phone number is ${phone.trim()}.` : "",
      message.trim(),
    ].filter(Boolean);

    track("contact_enquiry", { service: service || "none" });
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-beige/70 bg-white p-6 sm:p-8">
      <h2 className="font-serif text-[28px] leading-tight text-chocolate">Send an enquiry</h2>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
        Fill in the form and we will open WhatsApp with your message ready to send. Nothing is sent
        until you press send in WhatsApp.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="contact-name" className="label">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
            className="field"
            placeholder="e.g. Ama Mensah"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="label">
            Phone number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            className="field"
            placeholder="054 000 0000"
          />
        </div>

        <div>
          <label htmlFor="contact-service" className="label">
            Service of interest
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="field"
          >
            <option value="">Not sure yet</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="label">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            className="field resize-y"
            placeholder="Tell us what you need and when you would like to visit."
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-orange/10 px-4 py-3 text-sm text-orange-dark">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary mt-6 w-full">
        <Send className="h-4 w-4" aria-hidden="true" />
        Continue on WhatsApp
      </button>

      <p className="mt-4 text-center text-xs text-muted">
        Prefer to call?{" "}
        <a href={`tel:${site.phoneTel}`} className="font-semibold text-chocolate underline">
          {site.phoneDisplay}
        </a>
      </p>
    </form>
  );
}
