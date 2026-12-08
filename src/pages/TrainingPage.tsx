import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import {
  ROLE_TRACKS,
  TRAINING_DELIVERY_STEPS,
  TRAINING_FAQS,
  TRAINING_HERO,
  TRAINING_MODULES,
  TrainingTrack,
} from '@/content/training';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function TrainingPage() {
  const [trackFilter, setTrackFilter] = useState<'All' | TrainingTrack>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openBooking } = useWhatsAppBooking();

  const filteredModules =
    trackFilter === 'All'
      ? TRAINING_MODULES
      : TRAINING_MODULES.filter((mod) => mod.track === trackFilter);

  return (
    <>
      <SeoHead
        title="Fire Safety & System Training | Fire Guard"
        description="Hands-on training for facility staff, fire wardens, and engineers covering extinguisher operation, fire alarm panels, sprinkler risers, pump rooms, and evacuation drills."
        path="/training"
        schemaType="Service"
        schemaData={{
          name: 'Fire Safety & System Operation Training',
          description: TRAINING_HERO.description,
        }}
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker={TRAINING_HERO.kicker}
        title={TRAINING_HERO.title}
        description={TRAINING_HERO.description}
        breadcrumbCurrent="Training"
      />

      {/* 2. Why On-Site System Training Matters */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
              Site-Specific Instruction
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Trained People Turn Hardware Into Real Protection
            </h2>
            <p className="text-base text-[#5B6470] leading-relaxed">
              Generic slideshow courses rarely prepare staff for the real equipment mounted on their walls. Our instructors conduct sessions right inside your facility—walking teams through your exact alarm panel, extinguisher locations, riser isolation valves, and stairwell exits.
            </p>
            <p className="text-base text-[#5B6470] leading-relaxed">
              Every program combines concise operational theory with supervised practical drills so security officers, engineers, and floor wardens act decisively in the first two minutes of an incident.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  openBooking({
                    serviceType: 'Fire Safety Training',
                    contextItem: 'On-Site Team & Fire System Training',
                  })
                }
                className="group inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors"
              >
                <span>Schedule Team Training on WhatsApp</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FloatingFramedImage
              src={TRAINING_HERO.image}
              alt={TRAINING_HERO.imageAlt}
              width={720}
              height={540}
              variant={TRAINING_HERO.variant}
              offsetSide="right"
              aspectClass="aspect-[4/3]"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* 3. Sub-section: Hands-On Training Modules */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Curriculum &amp; Practical Drills
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                Six Modular Fire System &amp; Response Courses
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter training modules by track"
              className="flex flex-wrap gap-1.5 bg-white border border-[#E3E1DC] p-1"
            >
              {(['All', 'Equipment & Systems', 'Emergency & Evacuation'] as const).map((tab) => {
                const active = trackFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrackFilter(tab)}
                    className={`min-h-[44px] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1F24] text-white'
                        : 'text-[#5B6470] hover:text-[#1C1F24]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((mod) => (
              <article
                key={mod.id}
                className="tick-card group flex flex-col justify-between bg-white border border-[#E3E1DC] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span aria-hidden="true" className="tick-corner tick-corner-tl" />
                <span aria-hidden="true" className="tick-corner tick-corner-tr" />
                <span aria-hidden="true" className="tick-corner tick-corner-bl" />
                <span aria-hidden="true" className="tick-corner tick-corner-br" />

                <div>
                  <p className="text-xs text-[#5B6470] mb-3">
                    <span className="font-semibold text-[#C83E1C] tabular-nums">
                      {mod.code}. {mod.track}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{mod.duration}</span>
                  </p>

                  <h3 className="font-display text-2xl text-[#1C1F24] mb-2">{mod.title}</h3>
                  <p className="text-xs font-medium text-[#5B6470] mb-3">
                    For: {mod.audience}
                  </p>
                  <p className="text-sm text-[#5B6470] leading-relaxed mb-4">{mod.summary}</p>

                  <ul className="space-y-2 mb-5">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-sm text-[#1C1F24]">
                        <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E3E1DC] space-y-3">
                  <p className="text-xs text-[#5B6470]">
                    <span className="font-semibold text-[#1C1F24]">Practical Drill: </span>
                    {mod.practicalDrill}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceType: 'Fire Safety Training',
                        contextItem: `Module ${mod.code}: ${mod.title}`,
                      })
                    }
                    className="w-full min-h-[44px] px-4 py-2.5 border border-[#1C1F24] hover:bg-[#1C1F24] hover:text-white text-[#1C1F24] text-sm font-semibold transition-colors"
                  >
                    Book This Module
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sub-section: Role-Based Training Tracks */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Role-Based Programs
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Tailored Curriculum by Staff Responsibility
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROLE_TRACKS.map((track) => (
              <div
                key={track.role}
                className="bg-[#F7F6F3] border border-[#E3E1DC] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#C83E1C] mb-2">{track.cadence}</p>
                  <h3 className="font-display text-2xl text-[#1C1F24] mb-3">{track.role}</h3>
                  <p className="text-sm text-[#5B6470] leading-relaxed mb-4">{track.focus}</p>
                </div>

                <div className="pt-4 border-t border-[#E3E1DC]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470] mb-2">
                    Recommended Modules
                  </p>
                  <ul className="space-y-1 text-xs font-medium text-[#1C1F24]">
                    {track.recommendedModules.map((rm) => (
                      <li key={rm}>• {rm}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sub-section: How Delivery & Certification Works */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Session Structure
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              How a Fire Guard Training Day Runs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAINING_DELIVERY_STEPS.map((item) => (
              <div key={item.step} className="bg-white border border-[#E3E1DC] p-6">
                <p className="font-display text-4xl font-bold text-[#E4572E] tabular-nums mb-3">
                  {item.step}
                </p>
                <h3 className="font-display text-xl text-[#1C1F24] mb-2">{item.title}</h3>
                <p className="text-sm text-[#5B6470] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Training FAQ */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-8">
            Training Program FAQ
          </h2>
          <div className="divide-y divide-[#E3E1DC] border-y border-[#E3E1DC]">
            {TRAINING_FAQS.map((faq, idx) => {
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
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand
            serviceType="Fire Safety Training"
            heading="Book on-site fire system training on WhatsApp"
            subheading="Tell us your team size, facility type, and whether you need extinguisher, alarm panel, pump room, or evacuation drill training."
          />
        </div>
      </section>
    </>
  );
}
