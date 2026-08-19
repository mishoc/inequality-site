import Link from "next/link";
import { loadAllExplainerMeta } from "@/lib/explainers";

export const metadata = { title: "Learn the basics — Inequality Explained" };

export default async function LearnHub() {
  const articles = await loadAllExplainerMeta();
  return (
    <div className="mx-auto w-full max-w-[820px] px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Learn the basics</h1>
      <p className="mt-2 text-ink-soft">
        Plain-language explainers. Every factual claim links to the research it
        comes from; technical detail is a click away, never the only version.
      </p>
      <ul className="mt-8 space-y-4">
        {articles.map((a) => (
          <li key={a.slug} className="rounded-md border border-line p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted">{a.audience_level}</p>
            <h2 className="mt-1 text-xl font-semibold">
              <Link href={`/learn/${a.slug}`} className="hover:underline underline-offset-4">
                {a.title}
              </Link>
            </h2>
            <p className="mt-1 text-ink-soft">{a.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
