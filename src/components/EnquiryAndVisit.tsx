import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  StoreStatus,
  WEEKLY_HOURS,
  buildWhatsAppUrl,
} from '../data/business';
import { SafeImage } from './SafeImage';

interface EnquiryAndVisitProps {
  status: StoreStatus;
}

const ENQUIRY_TOPICS = [
  "Today's menu & prices",
  'Place a collection order',
  'Availability & wait time',
  'Group / bulk enquiry',
] as const;

const OPEN_DAYS = WEEKLY_HOURS.filter((d) => d.open !== null);

const TIME_WINDOWS = [
  '09:00 – 12:00',
  '12:00 – 15:00',
  '15:00 – 18:00',
  '18:00 – 20:00',
] as const;

export function EnquiryAndVisit({ status }: EnquiryAndVisitProps) {
  const defaultDay = status.todayIndex === 0 ? 'Monday' : WEEKLY_HOURS.find((d) => d.dayIndex === status.todayIndex)?.day || 'Monday';

  const [topic, setTopic] = useState<string>(ENQUIRY_TOPICS[0]);
  const [preferredDay, setPreferredDay] = useState<string>(defaultDay);
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[1]);
  const [customerName, setCustomerName] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'message' | 'address' | 'phone' | null>(null);

  const composedMessage = useMemo(() => {
    const lines = [
      `Hello ${BUSINESS_INFO.name},`,
      customerName.trim() ? `My name is ${customerName.trim()}.` : null,
      `Enquiry: ${topic}.`,
      `Preferred day & time: ${preferredDay}, ${timeWindow}.`,
      note.trim() ? `Details: ${note.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [customerName, note, preferredDay, timeWindow, topic]);

  const whatsAppHref = useMemo(() => buildWhatsAppUrl(composedMessage), [composedMessage]);

  async function copyText(text: string, field: 'message' | 'address' | 'phone') {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail quietly
    }
  }

  return (
    <>
      <section id="enquire" className="border-b border-[#DFE4DC] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9A5F0E]">Direct Contact</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#162620]">
                Prepare a WhatsApp message for the store.
              </h2>
              <p className="mt-4 max-w-[48ch] text-base leading-[1.65] text-[#4C5D55]">
                Choose what you are asking about and a time within our Monday to Saturday
                operating hours. Your message opens directly in WhatsApp addressed to{' '}
                <span className="font-medium text-[#162620] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
                .
              </p>

              <div className="mt-8 rounded-xl bg-[#EFF2ED] p-5">
                <p className="text-xs font-medium text-[#66756D]">Message Preview</p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#162620]">
                  {composedMessage}
                </pre>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#162620] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#223930] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(composedMessage, 'message')}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#C9D0C6] bg-white px-4 py-2 text-sm font-medium text-[#162620] transition-colors hover:border-[#162620] whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'message' ? (
                      <>
                        <Check className="h-4 w-4 text-[#162620]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-6 rounded-xl border border-[#DFE4DC] bg-[#F8F9F7] p-6 sm:p-8"
              >
                <fieldset>
                  <legend className="text-sm font-medium text-[#162620]">
                    What would you like to ask?
                  </legend>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ENQUIRY_TOPICS.map((option) => {
                      const active = topic === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTopic(option)}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#162620] ${
                            active
                              ? 'border-[#162620] bg-[#162620] text-white'
                              : 'border-[#DFE4DC] bg-white text-[#162620] hover:border-[#162620]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-day"
                      className="block text-sm font-medium text-[#162620]"
                    >
                      Preferred Day (Mon–Sat)
                    </label>
                    <select
                      id="enquiry-day"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-md border border-[#C9D0C6] bg-white px-3.5 py-2 text-sm text-[#162620] focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
                    >
                      {OPEN_DAYS.map((d) => (
                        <option key={d.day} value={d.day}>
                          {d.day} ({d.label})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-sm font-medium text-[#162620]"
                    >
                      Preferred Time Window
                    </label>
                    <select
                      id="enquiry-time"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-md border border-[#C9D0C6] bg-white px-3.5 py-2 text-sm text-[#162620] tabular-nums focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
                    >
                      {TIME_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-[#162620]"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Thabo or Lerato"
                    className="mt-2 min-h-[44px] w-full rounded-md border border-[#C9D0C6] bg-white px-3.5 py-2 text-sm text-[#162620] placeholder:text-[#66756D] focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-note"
                    className="block text-sm font-medium text-[#162620]"
                  >
                    Additional Details (optional)
                  </label>
                  <textarea
                    id="enquiry-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Number of meals, dietary questions, or collection time note..."
                    className="mt-2 w-full rounded-md border border-[#C9D0C6] bg-white px-3.5 py-2.5 text-sm text-[#162620] placeholder:text-[#66756D] focus:border-[#162620] focus:outline-none focus:ring-2 focus:ring-[#162620]/20"
                  />
                </div>

                <p className="text-xs text-[#66756D]">
                  No data is stored on any server. Clicking “Open in WhatsApp” launches your
                  own messaging app with the text above.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className="bg-[#F8F9F7] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-sm font-medium text-[#9A5F0E]">Location &amp; Hours</p>
                <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#162620]">
                  Visit us at 36 Kowie Street, Stilfontein.
                </h2>
                <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-[#4C5D55]">
                  Located in {BUSINESS_INFO.suburb} ({BUSINESS_INFO.postalCode}) within the{' '}
                  {BUSINESS_INFO.municipality}, conveniently reachable from neighbouring
                  Klerksdorp.
                </p>

                <div className="mt-6 space-y-3 border-y border-[#DFE4DC] py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 text-sm text-[#162620]">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4C5D55]"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS_INFO.fullAddress}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(BUSINESS_INFO.fullAddress, 'address')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4C5D55] underline-offset-4 hover:text-[#162620] hover:underline whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-[#162620] tabular-nums">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#4C5D55]"
                        aria-hidden="true"
                      />
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="underline-offset-4 hover:text-[#9A5F0E] hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneIntlDisplay})
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(BUSINESS_INFO.phoneDisplay, 'phone')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#4C5D55] underline-offset-4 hover:text-[#162620] hover:underline whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Number copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy number</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-sans text-sm font-semibold text-[#162620]">
                      Weekly Operating Hours (SAST)
                    </h3>
                    <span className="text-xs text-[#4C5D55]">
                      {status.isOpen ? 'Open now' : 'Closed now'}
                    </span>
                  </div>
                  <table className="w-full text-sm">
                    <tbody>
                      {WEEKLY_HOURS.map((entry) => {
                        const isToday = entry.dayIndex === status.todayIndex;
                        return (
                          <tr
                            key={entry.day}
                            className={`border-b border-[#DFE4DC] last:border-b-0 ${
                              isToday ? 'font-semibold text-[#162620]' : 'text-[#4C5D55]'
                            }`}
                          >
                            <td className="py-2.5 pr-4">
                              {entry.day}
                              {isToday && (
                                <span className="ml-2 text-xs font-medium text-[#9A5F0E]">
                                  Today
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 text-right tabular-nums">
                              {entry.label}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#162620] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#223930] whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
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

            <div className="lg:col-span-6">
              <SafeImage
                src={BUSINESS_INFO.images.neighborhood}
                alt="Sunlit tree-lined residential street in South Africa's North West highveld region"
                containerClassName="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFF2ED] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                fallbackLabel="Stilfontein, North West"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
