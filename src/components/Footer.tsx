import {
  BUSINESS_INFO,
  OwnerCustomizations,
  sanitizeExternalUrl,
} from '../data/business';

interface FooterProps {
  customizations: OwnerCustomizations;
  onOpenEditor: () => void;
}

export function Footer({ customizations, onOpenEditor }: FooterProps) {
  const socialLinks = [
    { label: 'Facebook', href: sanitizeExternalUrl(customizations.facebookUrl) },
    { label: 'Instagram', href: sanitizeExternalUrl(customizations.instagramUrl) },
    { label: 'TikTok', href: sanitizeExternalUrl(customizations.tiktokUrl) },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <footer className="border-t border-[#DFE4DC] bg-white py-12">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-medium text-[#162620]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[#4C5D55]">
              {BUSINESS_INFO.fullAddress}
              <br />
              Serving {BUSINESS_INFO.serviceArea}, {BUSINESS_INFO.region}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#66756D]">Contact &amp; Hours</p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#4C5D55]">
              <li className="tabular-nums">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="underline-offset-4 hover:text-[#162620] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneIntlDisplay})
                </a>
              </li>
              <li className="tabular-nums">Monday – Saturday: 09:00 – 20:00</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#66756D]">Links</p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#4C5D55]">
              <li>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-[#162620] hover:underline"
                >
                  Google Maps
                </a>
              </li>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:text-[#162620] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="text-left text-[#9A5F0E] underline-offset-4 hover:text-[#162620] hover:underline"
                >
                  Owner? Add menu &amp; links
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#DFE4DC] pt-6 text-xs text-[#66756D] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}</p>
          <p>
            Built from publicly listed details ({BUSINESS_INFO.listingSource}:{' '}
            <span className="tabular-nums">{BUSINESS_INFO.rating}/5</span> across{' '}
            {BUSINESS_INFO.reviewCount} reviews).
          </p>
        </div>
      </div>
    </footer>
  );
}
