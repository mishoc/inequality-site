import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-muted">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page isn&apos;t in the distribution.</h1>
      <p className="mt-3 text-ink-soft">Try the <Link href="/library" className="text-accent underline underline-offset-2">library</Link>, <Link href="/search" className="text-accent underline underline-offset-2">search</Link>, or go <Link href="/" className="text-accent underline underline-offset-2">home</Link>.</p>
    </div>
  );
}
