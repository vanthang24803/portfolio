import type { Work } from "@/types";

export function ClientLogos({ work, label }: { work: Work[]; label: string }) {
  const clients = [...new Map(work.flatMap((w) => w.project.flatMap((p) => p.client)).map((c) => [c.name, c])).values()];

  return (
    <div className="border-b border-hairline px-6 py-10 lg:px-8">
      <h2 className="sr-only">{label}</h2>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">
        {clients.map((client) => (
          <li key={client.name}>
            <a
              href={client.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-[15px] font-semibold text-ink-muted opacity-80 grayscale transition hover:text-foreground hover:opacity-100 hover:grayscale-0"
            >
              <img src={client.img} alt="" className="size-6 bg-white object-contain p-0.5" />
              {client.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
