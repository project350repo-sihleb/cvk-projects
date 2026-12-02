"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const services = [
  "Bathroom Renovation",
  "Home Maintenance",
  "Plumbing Services",
  "Ceiling Installation",
  "Tiling Wall & Floor",
  "Plastering & Skimming",
  "Brickwork & Corners",
  "Vinyl & Laminating Flooring",
];

export function WhatsAppForm() {
  const [errorMessage, setErrorMessage] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [fallbackUrl, setFallbackUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setFeedbackMessage("");
    setFallbackUrl("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const service = String(formData.get("service") ?? "");
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message) {
      setErrorMessage("Please enter your name and project details.");
      return;
    }

    const text = [
      "Hi Eric! 👋",
      "",
      `My name is *${name}*.`,
      `I need help with: *${service}*.`,
      "",
      `*Details:* ${message}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/27834361573?text=${encodeURIComponent(text)}`;
    const popup = window.open("about:blank", "_blank");

    if (popup) {
      popup.opener = null;
      popup.location.href = whatsappUrl;
      setFeedbackMessage("WhatsApp is opening with your project details.");
    } else {
      setFallbackUrl(whatsappUrl);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="mb-7">
        <span className="flex size-11 items-center justify-center rounded-xl bg-[#facc15]/10 text-[#facc15]">
          <Send aria-hidden="true" size={20} />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-white sm:text-2xl">
          Request a Quote
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#a0aec0]">
          Share a few details and send your enquiry directly to Eric on
          WhatsApp.
        </p>
      </div>

      <div>
        <label
          htmlFor="whatsapp-name"
          className="mb-2 block text-sm font-medium text-white/85"
        >
          Your name
        </label>
        <input
          id="whatsapp-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          placeholder="e.g. Alex Smith"
          className="min-h-12 w-full rounded-xl border border-white/10 bg-[#050b14]/70 px-4 text-base text-white outline-none transition placeholder:text-white/30 focus:border-[#facc15]/60 focus:ring-2 focus:ring-[#facc15]/10"
        />
      </div>

      <div>
        <label
          htmlFor="whatsapp-service"
          className="mb-2 block text-sm font-medium text-white/85"
        >
          Service needed
        </label>
        <select
          id="whatsapp-service"
          name="service"
          defaultValue={services[0]}
          className="min-h-12 w-full appearance-none rounded-xl border border-white/10 bg-[#050b14]/70 px-4 text-base text-white outline-none transition focus:border-[#facc15]/60 focus:ring-2 focus:ring-[#facc15]/10"
        >
          {services.map((service) => (
            <option key={service} value={service} className="bg-[#050b14]">
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="whatsapp-message"
          className="mb-2 block text-sm font-medium text-white/85"
        >
          Project details
        </label>
        <textarea
          id="whatsapp-message"
          name="message"
          required
          maxLength={2000}
          rows={4}
          placeholder="Tell us a little about what you need..."
          className="w-full resize-y rounded-xl border border-white/10 bg-[#050b14]/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/30 focus:border-[#facc15]/60 focus:ring-2 focus:ring-[#facc15]/10"
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/20 bg-red-400/[0.07] px-4 py-3 text-sm text-red-200"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        className="mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-bold text-white transition hover:bg-[#1fb356] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <Send aria-hidden="true" size={19} />
        Send via WhatsApp
      </button>

      {feedbackMessage && (
        <p role="status" className="text-center text-sm text-[#72e69d]">
          {feedbackMessage}
        </p>
      )}
      {fallbackUrl && (
        <p
          role="status"
          className="text-center text-sm leading-6 text-[#a0aec0]"
        >
          WhatsApp did not open automatically.{" "}
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#72e69d] underline underline-offset-4"
          >
            Continue to WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
