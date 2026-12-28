import { useMemo, useState } from 'react';
import { MessageCircle, Phone, Plus } from 'lucide-react';
import {
  BUSINESS_INFO,
  OwnerCustomizations,
  buildWhatsAppUrl,
} from '../data/business';
import { SafeImage } from './SafeImage';

interface AboutAndMenuProps {
  customizations: OwnerCustomizations;
  onOpenEditor: () => void;
}

export function AboutAndMenu({ customizations, onOpenEditor }: AboutAndMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(customizations.menuItems.map((item) => item.category.trim()).filter(Boolean))
    );
    return ['All', ...unique];
  }, [customizations.menuItems]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'All';

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return customizations.menuItems;
    return customizations.menuItems.filter(
      (item) => item.category.trim() === activeCategory
    );
  }, [customizations.menuItems, activeCategory]);

  const hasCustomMenu = customizations.menuItems.length > 0;

  return (
    <>
      <section id="about" className="border-b border-[#DFE4DC] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9A5F0E]">About the Listing</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#162620]">
                Local food and retail in the heart of Stilfontein.
              </h2>

              <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-[#4C5D55]">
                {customizations.aboutBio.trim()
                  ? customizations.aboutBio
                  : `${BUSINESS_INFO.name} operates at ${BUSINESS_INFO.streetAddress} in ${BUSINESS_INFO.suburb}, serving residents across Stilfontein and neighbouring Klerksdorp in the ${BUSINESS_INFO.municipality}.`}
              </p>

              <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-[#4C5D55]">
                {customizations.deliveryNote.trim()
                  ? customizations.deliveryNote
                  : `Public listings also note local vouchers and offers available through ${BUSINESS_INFO.listingSource}. Because daily offerings are not listed online in full, the quickest way to check what is being prepared today is to call or send a WhatsApp message.`}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#DFE4DC] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[#66756D]">Category</dt>
                  <dd className="mt-1 text-sm font-medium text-[#162620]">
                    Local food &amp; retail establishment
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#66756D]">Directory Deals</dt>
                  <dd className="mt-1 text-sm font-medium text-[#162620]">
                    Local store vouchers on {BUSINESS_INFO.listingSource}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#66756D]">Service Area</dt>
                  <dd className="mt-1 text-sm font-medium text-[#162620]">
                    {BUSINESS_INFO.serviceArea}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#66756D]">Ordering Channel</dt>
                  <dd className="mt-1 text-sm font-medium text-[#162620]">
                    In-store, phone &amp; WhatsApp
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="flex flex-col gap-3">
                <SafeImage
                  src={BUSINESS_INFO.images.kitchen}
                  alt="Independent kitchen counter with warm food being plated beside a cast-iron pan"
                  containerClassName="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFF2ED]"
                  fallbackLabel="Kitchen Preparation"
                />
                <p className="text-xs text-[#66756D]">
                  Fresh daily preparation · Open Monday to Saturday
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <SafeImage
                  src={BUSINESS_INFO.images.takeaway}
                  alt="Neatly packed kraft paper takeaway boxes and bag ready on a stone counter"
                  containerClassName="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFF2ED]"
                  fallbackLabel="Ready for Collection"
                />
                <p className="text-xs text-[#66756D]">
                  Direct counter collection at 36 Kowie Street
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="border-b border-[#DFE4DC] bg-[#F8F9F7] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#9A5F0E]">Menu &amp; Prices</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#162620]">
                {hasCustomMenu
                  ? 'Current menu published by the owner.'
                  : 'Ask directly for today’s menu and prices.'}
              </h2>
            </div>

            {hasCustomMenu && categories.length > 2 && (
              <div
                role="tablist"
                aria-label="Filter menu by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF2ED] p-1"
              >
                {categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] ${
                        isActive
                          ? 'bg-white text-[#162620] shadow-xs'
                          : 'text-[#4C5D55] hover:text-[#162620]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {hasCustomMenu ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between rounded-xl border border-[#DFE4DC] bg-white p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#66756D]">
                          {item.category || 'Menu Item'}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-[#162620]">
                          {item.name}
                        </h3>
                      </div>
                      <span className="shrink-0 text-base font-semibold text-[#162620] tabular-nums">
                        {item.priceZar ? `R${item.priceZar.replace(/^R/i, '')}` : 'Ask'}
                      </span>
                    </div>
                    {item.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[#4C5D55]">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[#EFF2ED] pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_INFO.name}, I would like to ask about ordering: ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162620] underline-offset-4 transition-colors hover:text-[#9A5F0E] hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Ask about this item</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[#DFE4DC] bg-white p-6 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl font-medium text-[#162620]">
                    No online price list is published yet
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-base leading-[1.65] text-[#4C5D55]">
                    Public pages for {BUSINESS_INFO.name} list the store’s address, hours, phone
                    number, and rating, without an itemized online menu or price list. To stay
                    accurate, no unverified dishes or prices are listed here. Reach out directly
                    for current items and pricing.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${BUSINESS_INFO.name}, please send me today's menu and prices.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#162620] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#223930] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Request Menu on WhatsApp</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#C9D0C6] bg-white px-5 py-2.5 text-sm font-medium text-[#162620] transition-colors hover:border-[#162620] hover:bg-[#EFF2ED] whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#DFE4DC] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-sm font-semibold text-[#162620]">
                    Managing {BUSINESS_INFO.name}?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C5D55]">
                    Add your real menu items, Rand prices, delivery details, and social media
                    pages to preview them directly in this storefront. Changes save on this
                    device.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenEditor}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#9A5F0E] underline-offset-4 transition-colors hover:text-[#162620] hover:underline whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add your menu items</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
