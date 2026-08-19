import Link from "next/link";

const NAV = [
  { href: "/learn", label: "Learn" },
  { href: "/data", label: "Data" },
  { href: "/library", label: "Library" },
  { href: "/perspectives", label: "Perspectives" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="border-b border-line">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-paper focus:p-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Inequality Explained
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:underline underline-offset-4">
              {n.label}
            </Link>
          ))}
          <Link href="/search" className="hover:underline underline-offset-4" aria-label="Search the site">
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
}
