import Link from "next/link";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "/studio", label: "CMS" }
];

export function SiteHeader() {
  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 lg:px-12">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-900 hover:text-[var(--accent)]">
          DZAKY
        </Link>

        <nav className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="uppercase text-sm tracking-[0.2em] text-gray-500 hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

