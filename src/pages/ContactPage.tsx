import { useState } from 'react';
import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { CONTACT_FAQS } from '@/content/faq';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { WhatsAppBookingForm } from '@/src/components/WhatsAppBookingForm';

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SeoHead
        title="Contact Fire Guard | Book a WhatsApp Safety Consultation"
        description="Schedule a fire safety site assessment, equipment quote, or AMC inspection directly with Fire Guard engineering via WhatsApp or phone."
        path="/contact"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="Contact & Dispatch Desk"
        title="Book a Fire Safety Consultation"
        description="Complete the site summary below to message our engineers directly on WhatsApp, or reach our office desk by phone during operating hours."
        breadcrumbCurrent="Contact"
      />

      {/* 2. WhatsApp Consultation Form + Direct Contact Cards */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 border border-[#E3E1DC] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-1.5">
              WhatsApp Consultation Form
            </p>
            <h2 className="font-display text-3xl text-[#1C1F24] mb-6">
              Send Your Site Details to Our Engineering Desk
            </h2>
            <WhatsAppBookingForm />
          </div>

          {/* 3. Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-[#E3E1DC] bg-[#F7F6F3] p-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Main Consultation Line
                  </p>
                  <p className="font-display text-2xl text-[#1C1F24] mt-1 tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#5B6470] mt-1">
                    Emergency AMC Dispatch: {SITE_CONFIG.emergencyLine}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-[#E3E1DC] bg-[#F7F6F3] p-6">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Engineering Tenders &amp; BOQs
                  </p>
                  <p className="text-sm font-semibold text-[#1C1F24] mt-1 break-all">
                    {SITE_CONFIG.email}
                  </p>
                  <p className="text-xs text-[#5B6470] mt-1">
                    Attach floor plans or equipment schedules for multi-site quotes.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. Office Hours */}
            <div className="border border-[#E3E1DC] bg-white p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 stroke-[1.5] text-[#C83E1C]" />
                <h3 className="font-display text-2xl text-[#1C1F24]">Office &amp; Dispatch Hours</h3>
              </div>
              <dl className="divide-y divide-[#E3E1DC] text-sm">
                {SITE_CONFIG.officeHours.map((row) => (
                  <div key={row.days} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5B6470]">{row.days}</dt>
                    <dd className="font-medium text-[#1C1F24] text-right tabular-nums">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Map Embed Placeholder */}
      <section className="bg-[#F7F6F3] py-14 sm:py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E3E1DC] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
                <MapPin className="w-4 h-4 stroke-[1.5]" />
                <span>Office &amp; Warehouse Location</span>
              </div>
              <h2 className="font-display text-3xl text-[#1C1F24]">
                Service Yard &amp; Equipment Counter
              </h2>
              <p className="text-sm text-[#5B6470] leading-relaxed">{SITE_CONFIG.address}</p>
              <p className="text-sm text-[#1C1F24] font-medium">{SITE_CONFIG.coverageArea}</p>
            </div>

            <div className="lg:col-span-7">
              <div
                aria-label="Map embed placeholder for Fire Guard headquarters"
                className="border border-[#E3E1DC] bg-[#F7F6F3] h-64 sm:h-72 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden"
              >
                <svg
                  viewBox="0 0 600 260"
                  className="absolute inset-0 w-full h-full opacity-40"
                  aria-hidden="true"
                >
                  <path d="M0 70 H600 M0 150 H600 M0 215 H600" stroke="#B8B4AC" strokeWidth="1" />
                  <path d="M120 0 V260 M280 0 V260 M450 0 V260" stroke="#B8B4AC" strokeWidth="1" />
                  <path d="M40 220 L280 150 L540 60" stroke="#1C1F24" strokeWidth="2.5" fill="none" />
                  <circle cx="280" cy="150" r="10" fill="#E4572E" />
                  <circle cx="280" cy="150" r="24" fill="none" stroke="#E4572E" strokeWidth="1.5" />
                </svg>
                <div className="relative z-10 bg-white border border-[#1C1F24] px-5 py-3.5 max-w-sm">
                  <p className="font-display text-lg text-[#1C1F24]">
                    Map Embed Placeholder
                  </p>
                  <p className="text-xs text-[#5B6470] mt-1">
                    Embed your verified Google Maps iframe or coordinates here before production launch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact FAQ */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-8">
            Consultation &amp; Dispatch FAQ
          </h2>
          <div className="divide-y divide-[#E3E1DC] border-y border-[#E3E1DC]">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[52px] py-4 flex items-center justify-between gap-4 text-left font-medium text-[#1C1F24]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 stroke-[1.5] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#5B6470] leading-relaxed">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
