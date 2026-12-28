import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, StoreStatus, buildWhatsAppUrl } from '../data/business';
import { SafeImage } from './SafeImage';

interface HeroProps {
  status: StoreStatus;
}

export function Hero({ status }: HeroProps) {
  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to ask about today's menu and availability.`
  );

  return (
    <section id="top" className="border-b border-[#DFE4DC] bg-[#F8F9F7]">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#4C5D55]">
              <span>{BUSINESS_INFO.serviceArea}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_INFO.region}</span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#162620]">
              Neighborhood food on Kowie Street, served Monday to Saturday.
            </h1>

            <p className="mt-5 max-w-[56ch] text-base leading-[1.65] text-[#4C5D55]">
              {BUSINESS_INFO.name} is an independent local food establishment in{' '}
              {BUSINESS_INFO.suburb}, near Klerksdorp. Rated{' '}
              <span className="font-semibold text-[#162620] tabular-nums">
                {BUSINESS_INFO.rating} / 5
              </span>{' '}
              across {BUSINESS_INFO.reviewCount} listed reviews on{' '}
              {BUSINESS_INFO.listingSource}. Call or message us directly for today’s menu,
              availability, and orders.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#162620] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#223930] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Store</span>
              </a>

              <a
                href="#visit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#C9D0C6] bg-white px-5 py-2.5 text-sm font-medium text-[#162620] transition-colors duration-150 hover:border-[#162620] hover:bg-[#EFF2ED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] focus-visible:ring-offset-2"
              >
                <span>Directions &amp; Hours</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-sm text-[#4C5D55]">
              <span className="font-medium text-[#162620]">
                {status.isOpen ? 'Open right now' : 'Currently closed'}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{status.summary.replace(/^(Open now · |Closed for the day · |Closed today · )/, '')}</span>
            </p>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={BUSINESS_INFO.images.hero}
              alt="Hearty freshly prepared meal on a warm timber table with toasted bread rolls, relish, and chilled drinks"
              loading="eager"
              containerClassName="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFF2ED] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="h-full w-full object-cover"
              fallbackLabel="S K'more Foods"
            />
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#DFE4DC] pt-8 sm:grid-cols-4 lg:mt-12">
          <div>
            <dt className="text-xs font-medium text-[#66756D]">Listed Rating</dt>
            <dd className="mt-1 font-display text-2xl font-medium text-[#162620] tabular-nums">
              {BUSINESS_INFO.rating} / 5
            </dd>
            <dd className="mt-0.5 text-xs text-[#4C5D55]">
              {BUSINESS_INFO.reviewCount} reviews on {BUSINESS_INFO.listingSource}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#66756D]">Opening Hours</dt>
            <dd className="mt-1 font-display text-2xl font-medium text-[#162620] tabular-nums">
              09:00 – 20:00
            </dd>
            <dd className="mt-0.5 text-xs text-[#4C5D55]">Monday to Saturday · Closed Sunday</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#66756D]">Address</dt>
            <dd className="mt-1 font-display text-2xl font-medium text-[#162620]">
              36 Kowie St
            </dd>
            <dd className="mt-0.5 text-xs text-[#4C5D55]">
              {BUSINESS_INFO.suburb}, {BUSINESS_INFO.postalCode}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#66756D]">Phone &amp; WhatsApp</dt>
            <dd className="mt-1 font-display text-2xl font-medium text-[#162620] tabular-nums">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline-offset-4 transition-colors hover:text-[#9A5F0E] hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </dd>
            <dd className="mt-0.5 text-xs text-[#4C5D55] tabular-nums">
              {BUSINESS_INFO.phoneIntlDisplay}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
