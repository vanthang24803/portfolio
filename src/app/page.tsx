"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "@/components/locale-provider";
import { Certificates } from "@/components/site/certificates";
import { ClientLogos } from "@/components/site/client-logos";
import { Contact } from "@/components/site/contact";
import { Hero } from "@/components/site/hero";
import { Organization } from "@/components/site/organization";
import { ProjectRow } from "@/components/site/project-row";
import { ProjectStrip } from "@/components/site/project-strip";
import { Results } from "@/components/site/results";
import { Section } from "@/components/site/section";
import { SideNav } from "@/components/site/side-nav";
import { Skills } from "@/components/site/skills";
import { DATA, DATA_JP } from "@/data/resume";
import { COPY } from "@/data/site-copy";
import type { DataType } from "@/types";

const rowId = (group: string, org: number, project: number) => `${group}-${org}-${project}`;

export default function Page() {
  const locale = useLocale();
  const s = useTranslations("Section");
  const copy = COPY[locale];
  const data = (locale === "ja" ? DATA_JP : DATA) as unknown as DataType;

  const [openRows, setOpenRows] = useState<Record<string, boolean>>({ [rowId("work", 0, 0)]: true });
  const toggle = (id: string) => setOpenRows((rows) => ({ ...rows, [id]: !rows[id] }));

  /* Cards and figures above the list open the matching row and bring it into view */
  const reveal = (org: number, project: number) => {
    const id = rowId("work", org, project);
    setOpenRows((rows) => ({ ...rows, [id]: true }));
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  };

  const organizations = (
    group: string,
    items: { name: string; role: string; href: string; logoUrl: string; start: string; end: string; project: DataType["work"][number]["project"] }[]
  ) =>
    items.map((item, org) => (
      <Organization key={org} name={item.name} role={item.role} href={item.href} logoUrl={item.logoUrl} period={`${item.start} – ${item.end}`}>
        {item.project.map((project, i) => {
          const id = rowId(group, org, i);
          return <ProjectRow key={id} id={id} project={project} copy={copy} open={!!openRows[id]} onToggle={() => toggle(id)} />;
        })}
      </Organization>
    ));

  return (
    <main id="top">
      <Hero />
      <ProjectStrip onSelect={(i) => reveal(0, i)} />
      <ClientLogos work={data.work} label={copy.clients} />

      <div className="grid lg:grid-cols-[10rem_minmax(0,1fr)]">
        <SideNav copy={copy} />
        <div className="min-w-0">
          <Section id="work" title={copy.work.title} subtitle={copy.work.subtitle}>
            <div className="space-y-12">
              {organizations("work", data.work.map((w) => ({ ...w, name: w.company, role: w.title })))}
            </div>
          </Section>

          <Results copy={copy} onSelect={reveal} />
          <Skills locale={locale} copy={copy} />

          <Section id="education" title={copy.education.title} subtitle={copy.education.subtitle}>
            <div className="space-y-12">
              {organizations("education", data.education.map((e) => ({ ...e, name: e.school, role: e.degree })))}
              <div>
                <h3 className="pb-3 text-base font-medium">{s("certification")}</h3>
                <div className="border-t border-hairline">
                  <Certificates items={data.certification} copy={copy} />
                </div>
              </div>
            </div>
          </Section>

          <Contact copy={copy} />
        </div>
      </div>
    </main>
  );
}
