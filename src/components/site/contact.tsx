"use client";

import { useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/site/section";
import { useTranslations } from "@/components/locale-provider";
import { DATA } from "@/data/resume";
import type { SiteCopy } from "@/data/site-copy";

export function Contact({ copy }: { copy: SiteCopy }) {
  const s = useTranslations("Section");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { email, tel, social } = DATA.contact;

  const channels = [
    { label: copy.contact.email, value: email, href: `mailto:${email}` },
    { label: copy.contact.phone, value: "(+84) 916 627 917", href: `tel:${tel}` },
    { label: "LinkedIn", value: "thang-nguyen-143488256", href: social.LinkedIn.url },
    { label: "GitHub", value: "vanthang24803", href: social.GitHub.url },
    { label: "Line", value: "line.me", href: social.Line.url },
    { label: "WhatsApp", value: "wa.me/84916627917", href: social.WhatsApp.url },
  ];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${email}?subject=${subject}&body=${body}`);
  };

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <Section id="contact" title={copy.contact.title} subtitle={copy.contact.subtitle}>
      <form onSubmit={submit} className="max-w-2xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            {s("yourName")}
            <input type="text" name="name" required autoComplete="name" placeholder={s("namePlaceholder")} value={form.name} onChange={set("name")} className="field mt-2 font-normal" />
          </label>
          <label className="block text-sm font-medium">
            {s("yourEmail")}
            <input type="email" name="email" required autoComplete="email" placeholder={s("emailPlaceholder")} value={form.email} onChange={set("email")} className="field mt-2 font-normal" />
          </label>
        </div>
        <label className="block text-sm font-medium">
          {s("yourMessage")}
          <textarea name="message" required rows={5} placeholder={s("messagePlaceholder")} value={form.message} onChange={set("message")} className="field mt-2 resize-y font-normal" />
        </label>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
          <button type="submit" className="btn-solid">
            {s("sendMessage")}
            <ChevronRight className="size-4" />
          </button>
          <p className="text-[13px] text-ink-faint">{copy.contact.note}</p>
        </div>
      </form>

      <ul className="mt-12 border-b border-hairline">
        {channels.map((channel) => (
          <li key={channel.label} className="border-t border-hairline">
            <a
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group grid grid-cols-[7rem_minmax(0,1fr)_1rem] items-center gap-4 py-4 text-sm"
            >
              <span className="font-medium">{channel.label}</span>
              <span className="truncate text-ink-muted">{channel.value}</span>
              <ChevronRight className="size-4 text-ink-faint transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
