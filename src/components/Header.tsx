import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#enquire', label: 'Enquire' },
  { href: '#visit', label: 'Visit' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFE4DC] bg-[#F8F9F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#162620] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] focus-visible:ring-offset-2"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4C5D55] underline-offset-4 transition-colors duration-150 hover:text-[#162620] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] focus-visible:ring-offset-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden items-center justify-center rounded-md bg-[#162620] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#223930] whitespace-nowrap shrink-0 md:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] focus-visible:ring-offset-2"
          >
            Call Store
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#162620] transition-colors hover:bg-[#EFF2ED] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#DFE4DC] bg-[#F8F9F7] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#162620] transition-colors hover:text-[#9A5F0E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#162620] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#223930]"
            >
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
