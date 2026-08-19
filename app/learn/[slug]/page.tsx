import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { EXPLAINER_SLUGS, loadExplainer } from "@/lib/explainers";
import { formatAuthors, getWorkById, WORKS_META } from "@/lib/research-works";
import SourceStamp from "@/components/SourceStamp";

export function generateStaticParams() {
  return EXPLAINER_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = await loadExplainer(slug);
  return e ? { title: `${e.meta.title} — Inequality Explained`, description: e.meta.summary } : {};
}

export default async function ExplainerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = await loadExplainer(slug);
  if (!e) notFound();
  const { meta, Body } = e;
  const sources = meta.sources.map(getWorkById);
  return (
    <article className="mx-auto w-full max-w-[760px] px-6 py-10">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        Explainer · {meta.audience_level} level
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{meta.title}</h1>
      <p className="mt-3 text-lg text-ink-soft">{meta.summary}</p>
      <div className="prose-site mt-6 text-[17px]">
        <Body />
      </div>
      <aside className="mt-10 rounded-md border border-line bg-surface p-4 text-sm">
        <h2 className="font-semibold">Sources for this page</h2>
        <ul className="mt-2 space-y-1">
          {sources.map((w) =>
            w ? (
              <li key={w.id}>
                <Link href={`/library/${w.type === "paper" ? "papers" : "books"}/${w.id}`} className="text-accent underline underline-offset-2">
                  {w.title}
                </Link>{" "}
                <span className="text-muted">— {formatAuthors(w.authors)}, {w.year}</span>
              </li>
            ) : null,
          )}
        </ul>
        <div className="mt-3">
          <SourceStamp
            label="Bibliography verified"
            date={WORKS_META.migrated_date}
            source="publisher pages, NBER, Semantic Scholar"
            href="/about/how-we-verify-citations"
          />
        </div>
      </aside>
    </article>
  );
}
