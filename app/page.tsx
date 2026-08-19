import AudienceCard from "@/components/AudienceCard";
import { getAllWorks } from "@/lib/research-works";

export default function Home() {
  const n = getAllWorks().length;
  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-12">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">
          Income inequality, explained from the research.
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          A nonpartisan guide to what economists and political scientists have
          actually found — {n} foundational papers and books, every claim
          sourced, every citation count verified, and the open debates presented
          as open. We take no policy positions.
        </p>
      </section>
      <section className="mt-10 grid gap-4 md:grid-cols-3" aria-label="Choose where to start">
        <AudienceCard
          who="Citizens"
          title="Start with the basics"
          body="Is inequality actually rising? How is it measured? Plain-language explainers, every fact traceable."
          href="/learn"
          cta="Learn the basics"
        />
        <AudienceCard
          who="Researchers"
          title="Search the library"
          body="A verified bibliography with plain and technical summaries, contested-finding flags, and sourced citation counts."
          href="/library"
          cta="Open the library"
        />
        <AudienceCard
          who="Educators & media"
          title="Grab ready-made resources"
          body="Reading lists by audience and balanced framing of the field's real debates, built for lesson plans and articles."
          href="/resources"
          cta="Browse resources"
        />
      </section>
      <section className="mt-12 max-w-2xl text-sm text-muted">
        <p>
          How we stay trustworthy: every citation count on this site shows where
          it came from and when it was checked — or says plainly that it hasn&apos;t
          been verified. Contested findings link to a page presenting each side.
          Read our{" "}
          <a href="/about/editorial-standards" className="underline underline-offset-2">
            editorial standards
          </a>
          .
        </p>
      </section>
    </div>
  );
}
