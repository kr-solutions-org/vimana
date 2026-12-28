"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const fields: [keyof FormValues, string, boolean][] = [
  ["name", "Name", false],
  ["email", "Email", false],
  ["phone", "Phone (optional)", false],
  ["subject", "Subject", false],
  ["message", "Message", true],
];

export default function ContactForm({
  whatsappNumber = "94000000000",
  brandName = "Vimana Collective",
  successEyebrow = "Message Received",
  successMessage = "Thank you. We will be in touch soon.",
}: {
  whatsappNumber?: string;
  brandName?: string;
  successEyebrow?: string;
  successMessage?: string;
}) {
  const [form, setForm] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fallback">("idle");
  const reduceMotion = useReducedMotion();

  const validate = () => {
    const nextErrors: Partial<FormValues> = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email";
    if (form.phone && !/^[+\d\s()-]{7,}$/.test(form.phone)) {
      nextErrors.phone = "Enter a valid phone number";
    }
    if (!form.subject.trim()) nextErrors.subject = "Required";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please write at least 10 characters";
    }
    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const openWhatsApp = () => {
    const digits = whatsappNumber.replace(/[^\d]/g, "");
    const text = `Hello ${brandName}, I am ${form.name}. ${form.subject}: ${form.message}`;
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`, "_blank");
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) setStatus("ok");
      else {
        setStatus("fallback");
        openWhatsApp();
      }
    } catch {
      setStatus("fallback");
      openWhatsApp();
    }
  }

  if (status === "ok") {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
        className="rounded-[2px] border border-cream/20 bg-earth/25 p-8 shadow-2xl backdrop-blur-sm"
      >
        <p className="text-[11px] uppercase tracking-[.22em] text-gold">{successEyebrow}</p>
        <p className="mt-3 font-serif text-3xl font-light text-cream">
          {successMessage}
        </p>
      </motion.div>
    );
  }

  const inputClass =
    "mt-2 w-full border border-cream/20 bg-deep/65 px-4 py-3 text-base normal-case tracking-normal text-cream placeholder:text-cream/40 transition-colors focus:border-gold focus:outline-none";

  return (
    <form
      onSubmit={submit}
      noValidate
      className="space-y-5 rounded-[2px] border border-cream/20 bg-earth/25 p-6 shadow-2xl backdrop-blur-sm sm:p-8"
    >
      {fields.map(([key, label, isArea]) => (
        <label key={key} className="block text-[11px] uppercase tracking-[.2em] text-gold">
          {label}
          {isArea ? (
            <textarea
              rows={5}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              aria-invalid={!!errors[key]}
              className={inputClass}
            />
          ) : (
            <input
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              aria-invalid={!!errors[key]}
              className={inputClass}
            />
          )}
          {errors[key] && (
            <span className="mt-1.5 block text-xs normal-case tracking-normal text-amber-300">
              {errors[key]}
            </span>
          )}
        </label>
      ))}

      <button disabled={status === "sending"} className="btn btn-light group mt-2">
        {status === "sending" ? "Sending…" : "Send Message"}
        <ArrowUpRight
          size={15}
          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </button>

      {status === "fallback" && (
        <p className="text-sm leading-relaxed text-cream/75">
          Email delivery is not configured yet, so WhatsApp was opened with your message instead.
        </p>
      )}
    </form>
  );
}
