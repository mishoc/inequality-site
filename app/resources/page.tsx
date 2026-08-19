import Link from "next/link";
import lists from "@/content/resources/reading-lists.json";

export const metadata = { title: "Resources — Inequality Explained" };

export default function ResourcesPage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Resources</h1>
      <p className="mt-2 text-ink-soft">One reading list per audience, built entirely from pages on this site — so every link carries its sourcing with it.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {lists.lists.map((l) => (
          <section key={l.id} className="rounded-md border border-line p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">{l.audience}</p>
            <h2 className="mt-1 text-xl font-semibold">{l.title}</h2>
            <p className="mt-1 text-sm text-ink-soft">{l.description}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
              {l.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-accent underline underline-offset-2">{i.label}</Link>
                  <span className="text-muted"> — {i.note}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
