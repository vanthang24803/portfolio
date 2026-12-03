"use client";

import { useClientLocale } from "@/components/locale-provider";
import { DATA } from "@/data/resume";
import { COPY, CV_PATH } from "@/data/site-copy";

export function Footer() {
  const { locale } = useClientLocale();
  const copy = COPY[locale];
  const { social } = DATA.contact;

  const columns = [
    {
      title: copy.footer.onPage,
      links: (["work", "results", "skills", "education"] as const).map((id) => ({ label: copy.toc[id], href: `#${id}` })),
    },
    {
      title: copy.footer.contact,
      links: [social.Gmail, social.LinkedIn, social.GitHub, social.Line, social.WhatsApp].map((s) => ({ label: s.name, href: s.url })),
    },
    {
      title: copy.footer.cv,
      links: [
        { label: copy.footer.cvEn, href: CV_PATH.en },
        { label: copy.footer.cvJa, href: CV_PATH.ja },
      ],
    },
  ];

  return (
    <footer className="border-t border-hairline px-6 py-12 lg:px-8">
      <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-4">
        <div className="sm:col-span-3 lg:col-span-1">
          <p className="font-semibold tracking-[-0.02em]">Thang Nguyen</p>
          <p className="mt-2 text-sm text-ink-muted">{copy.footer.tagline}</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-medium">{column.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("#") || link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-sm text-ink-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-14 text-sm text-ink-faint">© {new Date().getFullYear()} {DATA.name}</p>
    </footer>
  );
}
