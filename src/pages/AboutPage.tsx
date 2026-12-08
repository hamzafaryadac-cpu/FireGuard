import {
  ABOUT_STORY,
  CERTIFICATIONS,
  MISSION_VALUES,
  TEAM_MEMBERS,
  TIMELINE,
} from '@/content/about';
import { CONSULTATION_STEPS } from '@/content/site';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Fire Guard | Engineering, Certifications & Field Team"
        description="Learn about Fire Guard's fire protection engineering heritage, UL/FM hardware standards, leadership team, and field commissioning process."
        path="/about"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="About Fire Guard"
        title={ABOUT_STORY.headline}
        description={ABOUT_STORY.intro}
        breadcrumbCurrent="About"
      />

      {/* 2. Company Story */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
              Company Story
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Supplying Hardware and Field Engineering Under One Roof
            </h2>
            {ABOUT_STORY.paragraphs.map((p) => (
              <p key={p} className="text-base text-[#5B6470] leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-6">
            <FloatingFramedImage
              src={ABOUT_STORY.image}
              alt={ABOUT_STORY.imageAlt}
              width={720}
              height={540}
              variant="about-team"
              offsetSide="right"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* 3. Mission and Values */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Operating Principles
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Mission &amp; Engineering Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MISSION_VALUES.map((val, idx) => (
              <div key={val.title} className="bg-white border border-[#E3E1DC] p-6">
                <p className="font-display text-2xl font-bold text-[#E4572E] tabular-nums mb-3">
                  0{idx + 1}
                </p>
                <h3 className="font-display text-2xl text-[#1C1F24] mb-2">{val.title}</h3>
                <p className="text-sm text-[#5B6470] leading-relaxed">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Leadership [Placeholder Profiles]
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Senior Engineers Leading Every Site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="border border-[#E3E1DC] bg-white p-6">
                <p className="text-xs font-semibold text-[#C83E1C] mb-2">{member.credential}</p>
                <h3 className="font-display text-2xl text-[#1C1F24]">{member.name}</h3>
                <p className="text-sm font-medium text-[#5B6470] mb-4">{member.role}</p>
                <p className="text-sm text-[#5B6470] leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Certifications */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Standards &amp; Licensing
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Certifications &amp; Compliance Alignment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="bg-white border border-[#E3E1DC] p-6">
                <p className="font-display text-2xl text-[#1C1F24] mb-1">{cert.code}</p>
                <p className="text-xs font-semibold text-[#C83E1C] mb-3">{cert.label}</p>
                <p className="text-sm text-[#5B6470] leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Timeline */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Milestones [Placeholder History]
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              Growth Across Commercial &amp; Industrial Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((entry) => (
              <div key={entry.year} className="border-t-2 border-[#1C1F24] pt-5">
                <p className="font-display text-3xl font-bold text-[#E4572E] tabular-nums mb-2">
                  {entry.year}
                </p>
                <h3 className="font-display text-xl text-[#1C1F24] mb-2">{entry.title}</h3>
                <p className="text-sm text-[#5B6470] leading-relaxed">{entry.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Process */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
              Execution Discipline
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              From Initial Message to Tagged Handover
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTATION_STEPS.map((item) => (
              <div key={item.step} className="bg-white border border-[#E3E1DC] p-6">
                <p className="font-display text-3xl text-[#1C1F24] tabular-nums mb-2">
                  {item.step}
                </p>
                <h3 className="font-display text-xl text-[#1C1F24] mb-2">{item.title}</h3>
                <p className="text-sm text-[#5B6470] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand />
        </div>
      </section>
    </>
  );
}
