import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted">
        <span>Nonpartisan · every claim sourced · no policy positions</span>
        <span className="flex flex-wrap gap-4">
          <Link href="/about/editorial-standards" className="hover:text-ink underline underline-offset-2">Editorial standards</Link>
          <Link href="/about/how-we-verify-citations" className="hover:text-ink underline underline-offset-2">How we verify citations</Link>
          <Link href="/about/corrections" className="hover:text-ink underline underline-offset-2">Corrections</Link>
          <Link href="/about/contact" className="hover:text-ink underline underline-offset-2">Contact</Link>
        </span>
      </div>
    </footer>
  );
}
