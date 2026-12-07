"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";

interface ContactComposerProps {
  recipientEmail: string;
}

const INQUIRY_TOPICS = [
  "Robotics / UAV Engineering Role",
  "Research Lab Collaboration",
  "Embedded & AI Systems Prototyping",
  "General Technical Inquiry",
] as const;

export function ContactComposer({ recipientEmail }: ContactComposerProps) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${topic}${organization ? ` — ${organization}` : ""}`,
    );
    const bodyLines = [
      `Name: ${name || "Not provided"}`,
      `Organization: ${organization || "Not provided"}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message || "(No message entered)",
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6"
    >
      <div className="border-b border-[#E2E8F0] pb-4">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>STRUCTURED INQUIRY COMPOSER</span>
        </div>
        <p className="mt-1 text-xs text-[#64748B]">
          Generates a pre-formatted email draft in your default mail client (no
          third-party form tracker).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono-tech text-xs font-medium text-[#0B1F3A]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. / Eng. Name"
            className="mt-1.5 w-full rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono-tech text-xs font-medium text-[#0B1F3A]"
          >
            Organization / Lab
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="University, Startup, or R&D Lab"
            className="mt-1.5 w-full rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block font-mono-tech text-xs font-medium text-[#0B1F3A]"
        >
          Inquiry Category
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A]"
        >
          {INQUIRY_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono-tech text-xs font-medium text-[#0B1F3A]"
        >
          Technical Brief / Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline the project, role, or research collaboration scope..."
          className="mt-1.5 w-full rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B]"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Open in Mail Client</span>
      </button>
    </form>
  );
}
