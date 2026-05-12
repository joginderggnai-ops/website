"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Replace with your real API endpoint or server action.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-2xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Get in touch
          </h2>
          <p className="text-lg text-gray-500">
            Have a question or ready to get started? We&apos;d love to hear from you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
          <div className="mb-5">
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-gray-700">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Smith"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-gray-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
            />
          </div>

          <div className="mb-7">
            <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us what you're building..."
              className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending" || status === "success"}
            className="w-full rounded-full bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
          >
            {status === "sending" ? "Sending…" : status === "success" ? "Message sent!" : "Send message"}
          </button>

          {status === "success" && (
            <p className="mt-4 text-center text-sm font-medium text-green-600">
              Thanks! We&apos;ll be in touch soon.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-center text-sm font-medium text-red-600">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
