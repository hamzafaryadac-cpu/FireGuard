import { KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, ProjectSector } from '@/content/projects';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { SiteImage } from '@/src/components/SiteImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ProjectsPage() {
  const [sector, setSector] = useState<'All' | ProjectSector>('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { openBooking } = useWhatsAppBooking();

  const filteredProjects =
    sector === 'All' ? PROJECTS : PROJECTS.filter((p) => p.sector === sector);

  const featuredProject = PROJECTS[0];

  const handleTestimonialKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTestimonial((prev) => (prev + 1) % PROJECTS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTestimonial((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    }
  };

  return (
    <>
      <SeoHead
        title="Projects Showcase & Client Testimonials | Fire Guard"
        description="Inspect completed commercial, residential, and industrial fire safety installations, commissioning case studies, and client testimonials from Fire Guard."
        path="/projects"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="Projects Showcase"
        title="Completed Installations, Retrofits & Client Outcomes"
        description="Explore documented sprinkler, fire alarm, pump-room, and suppression commissioning projects alongside direct feedback from facility and safety leads."
        breadcrumbCurrent="Projects"
      />

      {/* 2. Filterable Projects Grid */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Commissioned Portfolio [Placeholder Projects]
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                Filter by Facility Sector
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by sector"
              className="flex flex-wrap items-center gap-1.5 bg-[#F7F6F3] border border-[#E3E1DC] p-1"
            >
              {(['All', 'Commercial', 'Residential', 'Industrial'] as const).map((tab) => {
                const active = sector === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSector(tab)}
                    className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between bg-white border border-[#E3E1DC] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block aspect-[4/3] overflow-hidden border-b border-[#E3E1DC]"
                  >
                    <SiteImage
                      src={project.image}
                      alt={project.imageAlt}
                      width={600}
                      height={450}
                      variant={project.illustration}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[#5B6470]">
                      <span className="font-semibold text-[#C83E1C]">{project.sector}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.year}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.facilitySize}</span>
                    </p>

                    <h3 className="font-display text-2xl text-[#1C1F24]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-[#C83E1C] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#5B6470] leading-relaxed">{project.scope}</p>

                    <p className="text-xs font-semibold text-[#1C1F24] pt-1">
                      Outcome: {project.outcomeMetric}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#E3E1DC] flex items-center justify-between gap-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group/link inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors"
                  >
                    <span>Project details</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceType: 'New System Installation',
                        contextItem: `Similar scope: ${project.title}`,
                      })
                    }
                    className="min-h-[44px] px-3.5 py-2 border border-[#1C1F24] hover:bg-[#1C1F24] hover:text-white text-xs font-semibold text-[#1C1F24] transition-colors whitespace-nowrap"
                  >
                    Enquire scope
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Case Study Spotlight */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
              Featured Case Study · {featuredProject.sector}
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">
              {featuredProject.title}
            </h2>
            <p className="text-sm text-[#5B6470]">
              {featuredProject.client} <span aria-hidden="true">·</span> {featuredProject.location}{' '}
              <span aria-hidden="true">·</span> {featuredProject.duration}
            </p>
            <p className="text-base text-[#1C1F24] leading-relaxed">
              {featuredProject.challenge}
            </p>
            <p className="text-sm text-[#5B6470] leading-relaxed">
              {featuredProject.solution}
            </p>

            <ul className="space-y-2 pt-1">
              {featuredProject.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2 text-sm text-[#1C1F24]">
                  <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to={`/projects/${featuredProject.slug}`}
                className="group inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#1C1F24] hover:bg-[#C83E1C] text-white text-sm font-semibold transition-colors"
              >
                <span>Read full case study</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FloatingFramedImage
              src={featuredProject.image}
              alt={featuredProject.imageAlt}
              width={720}
              height={540}
              variant={featuredProject.illustration}
              offsetSide="right"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* 4. Client Testimonials */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div
          tabIndex={0}
          onKeyDown={handleTestimonialKeyDown}
          aria-label="Project client testimonials (use left and right arrow keys to step)"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 focus:outline-none"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Client Testimonials [Placeholder Quotes]
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                Verified Feedback by Project &amp; Facility Lead
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveTestimonial((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)
                }
                aria-label="Highlight previous client testimonial"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] hover:border-[#1C1F24] text-[#1C1F24] transition-colors"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % PROJECTS.length)}
                aria-label="Highlight next client testimonial"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] hover:border-[#1C1F24] text-[#1C1F24] transition-colors"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeTestimonial;
              return (
                <article
                  key={project.id}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`cursor-pointer border p-6 flex flex-col justify-between transition-all duration-200 ${
                    isSelected
                      ? 'border-[#1C1F24] bg-[#F7F6F3]'
                      : 'border-[#E3E1DC] bg-white hover:border-[#5B6470]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-[#C83E1C] mb-3">
                      {project.outcomeMetric}
                    </p>
                    <blockquote className="text-sm text-[#1C1F24] leading-relaxed">
                      “{project.testimonial.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E3E1DC] flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#1C1F24]">
                        {project.testimonial.author}
                      </p>
                      <p className="text-xs text-[#5B6470]">
                        {project.testimonial.role} · {project.testimonial.company}
                      </p>
                    </div>

                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-[#1C1F24] hover:text-[#C83E1C] whitespace-nowrap shrink-0"
                    >
                      View project →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand />
        </div>
      </section>
    </>
  );
}
