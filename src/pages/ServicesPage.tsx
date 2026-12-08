import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { MAINTENANCE_PLANS, SERVICES } from '@/content/services';
import { SERVICE_FAQS } from '@/content/faq';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ServicesPage() {
  const [filter, setFilter] = useState<'All' | 'Installation' | 'Maintenance' | 'Compliance'>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openBooking } = useWhatsAppBooking();

  const filteredServices =
    filter === 'All' ? SERVICES : SERVICES.filter((svc) => svc.category === filter);

  return (
    <>
      <SeoHead
        title="Fire Safety Services | Installation, Upgrades, AMC & Testing"
        description="Explore Fire Guard engineering services: new fire system installation, existing system upgrades, preventive AMC maintenance, inspection testing, and fire alarm servicing."
        path="/services"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="Engineering & Field Services"
        title="Installation, Retrofits & Compliance Testing"
        description="Certified field crews executing new builds, live-building upgrades, and quarterly maintenance contracts across commercial, residential, and industrial properties."
        breadcrumbCurrent="Services"
      />

      {/* 2. Service Filter + Cards */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-section text-[#1C1F24]">Core Service Scopes</h2>

            <div
              role="tablist"
              aria-label="Filter services by category"
              className="flex flex-wrap gap-1.5 bg-[#F7F6F3] border border-[#E3E1DC] p-1"
            >
              {(['All', 'Installation', 'Maintenance', 'Compliance'] as const).map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1F24] text-white'
                        : 'text-[#5B6470] hover:text-[#1C1F24]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc, idx) => (
              <article
                key={svc.slug}
                className="tick-card group flex flex-col justify-between bg-white border border-[#E3E1DC] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span aria-hidden="true" className="tick-corner tick-corner-tl" />
                <span aria-hidden="true" className="tick-corner tick-corner-tr" />
                <span aria-hidden="true" className="tick-corner tick-corner-bl" />
                <span aria-hidden="true" className="tick-corner tick-corner-br" />

                <div>
                  <p className="text-xs text-[#5B6470] mb-3">
                    <span className="font-semibold text-[#C83E1C]">0{idx + 1}. {svc.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{svc.standards.join(' / ')}</span>
                  </p>
                  <h3 className="font-display text-2xl text-[#1C1F24] mb-3">{svc.title}</h3>
                  <p className="text-sm text-[#5B6470] leading-relaxed mb-5">{svc.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {svc.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#1C1F24]">
                        <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E3E1DC]">
                  <Link
                    to={`/services/${svc.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors"
                  >
                    <span>Full scope</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openBooking({ serviceType: svc.title })}
                    className="min-h-[40px] px-3.5 py-2 bg-[#1C1F24] hover:bg-[#C83E1C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    Book service
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. New vs Existing Systems Breakdown */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Project Methodology
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              New Construction vs. Existing Building Upgrades
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E3E1DC] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Greenfield / New Build
              </p>
              <h3 className="font-display text-2xl text-[#1C1F24] mb-4">
                New Fire System Installation
              </h3>
              <ul className="space-y-3 text-sm text-[#5B6470]">
                <li>• Hydraulic design coordinated directly with MEP BIM models</li>
                <li>• Full pump room, water tank suction, and ring-main rigging</li>
                <li>• Pre-occupancy hydrostatic testing and municipal witness sign-off</li>
                <li>• As-built drawings and valve zone charts handed over at completion</li>
              </ul>
            </div>

            <div className="bg-white border border-[#E3E1DC] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Brownfield / Live Site
              </p>
              <h3 className="font-display text-2xl text-[#1C1F24] mb-4">
                Existing System Upgrade &amp; Retrofit
              </h3>
              <ul className="space-y-3 text-sm text-[#5B6470]">
                <li>• Ultrasonic pipe wall inspection and legacy loop fault tracing</li>
                <li>• Phased zone isolation so occupied floors keep continuous protection</li>
                <li>• Conventional-to-addressable panel swaps using existing conduit where sound</li>
                <li>• Rack-level sprinkler head adjustments after warehouse layout changes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Maintenance Plans */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Annual Maintenance Contracts (AMC)
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Preventive Servicing Tiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MAINTENANCE_PLANS.map((plan) => (
              <div
                key={plan.name}
                className="border border-[#E3E1DC] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#C83E1C] mb-1">{plan.cadence}</p>
                  <h3 className="font-display text-2xl text-[#1C1F24] mb-1">{plan.name}</h3>
                  <p className="text-xs text-[#5B6470] mb-5">{plan.target}</p>
                  <ul className="space-y-2.5 text-sm text-[#1C1F24] mb-6">
                    {plan.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      serviceType: 'Preventive Maintenance (AMC)',
                      contextItem: `${plan.name} (${plan.cadence})`,
                    })
                  }
                  className="w-full min-h-[44px] px-4 py-2.5 border border-[#1C1F24] hover:bg-[#1C1F24] hover:text-white text-[#1C1F24] text-sm font-semibold transition-colors"
                >
                  Request AMC Quote on WhatsApp
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Inspection Checklist */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Audit Readiness
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Standard On-Site Inspection Checklist
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Detection & Panels',
                points: ['Smoke & heat detector sensitivity', 'Standby battery load test', 'Relay & lift recall checks'],
              },
              {
                title: 'Water & Pumps',
                points: ['Electric & diesel pump churn run', 'Jockey cut-in/out pressure', 'Main drain static/residual test'],
              },
              {
                title: 'Valves & Sprinklers',
                points: ['OS&Y valve tamper switch check', 'Deflector 450 mm clearance audit', 'Spare head cabinet inventory'],
              },
              {
                title: 'Portable & Hoses',
                points: ['Cylinder pressure & tamper pins', 'Hydrostatic re-test date audit', '30 m hose reel swing & leak test'],
              },
            ].map((block) => (
              <div key={block.title} className="bg-white border border-[#E3E1DC] p-5">
                <h3 className="font-display text-xl text-[#1C1F24] mb-3">{block.title}</h3>
                <ul className="space-y-2 text-sm text-[#5B6470]">
                  {block.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-white border border-[#E3E1DC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-[#1C1F24]">
                Need Staff Training on These Systems?
              </p>
              <p className="text-sm text-[#5B6470]">
                Book hands-on extinguisher, alarm panel, pump room, and fire warden evacuation drills at your site.
              </p>
            </div>
            <Link
              to="/training"
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1F24] hover:bg-[#C83E1C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore training modules</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-8">
            Frequently Asked Service Questions
          </h2>
          <div className="divide-y divide-[#E3E1DC] border-y border-[#E3E1DC]">
            {SERVICE_FAQS.map((faq, idx) => {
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

      {/* 7. Final CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand />
        </div>
      </section>
    </>
  );
}
