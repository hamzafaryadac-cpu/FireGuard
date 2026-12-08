import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PROJECTS } from '@/content/projects';
import { SeoHead } from '@/src/components/SeoHead';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { SiteImage } from '@/src/components/SiteImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useWhatsAppBooking();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-section text-[#1C1F24] mb-4">Project Not Found</h1>
        <p className="text-[#5B6470] mb-6">
          The requested project case study could not be located. Browse all completed installations below.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1F24] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          <span>Back to Projects Showcase</span>
        </Link>
      </section>
    );
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${project.title} | Fire Guard Project Case Study`}
        description={project.scope}
        path={`/projects/${project.slug}`}
      />

      {/* Project Hero */}
      <section className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6470] hover:text-[#1C1F24] mb-6"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span>Back to Projects Showcase</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <FloatingFramedImage
                src={project.image}
                alt={project.imageAlt}
                width={720}
                height={540}
                variant={project.illustration}
                offsetSide="left"
                aspectClass="aspect-[4/3]"
                loading="eager"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs text-[#5B6470]">
                <span className="font-semibold text-[#C83E1C]">{project.sector}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.year}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.standards.join(' / ')}</span>
              </p>

              <h1 className="font-display text-hero text-[#1C1F24]">{project.title}</h1>

              <p className="text-base text-[#5B6470] leading-relaxed">{project.scope}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-[#E3E1DC] p-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Client
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1F24]">{project.client}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Location
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1F24]">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Facility Scale
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1F24]">{project.facilitySize}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Schedule
                  </dt>
                  <dd className="mt-1 font-medium text-[#1C1F24]">{project.duration}</dd>
                </div>
              </dl>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      serviceType: 'New System Installation',
                      contextItem: `Similar to: ${project.title}`,
                    })
                  }
                  className="group inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors"
                >
                  <span>Book Similar Site Assessment</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Challenge, Solution, Systems & Deliverables */}
      <section className="bg-white py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl text-[#1C1F24] mb-3">Site Challenge</h2>
              <p className="text-base text-[#5B6470] leading-relaxed">{project.challenge}</p>
            </div>

            <div>
              <h2 className="font-display text-3xl text-[#1C1F24] mb-3">
                Engineering Solution
              </h2>
              <p className="text-base text-[#5B6470] leading-relaxed">{project.solution}</p>
            </div>

            <div>
              <h2 className="font-display text-3xl text-[#1C1F24] mb-4">
                Handover Deliverables
              </h2>
              <ul className="space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1C1F24]">
                    <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="border border-[#E3E1DC] bg-[#F7F6F3] p-6 space-y-4">
              <h3 className="font-display text-2xl text-[#1C1F24]">Systems Commissioned</h3>
              <ul className="space-y-2.5 text-sm text-[#1C1F24]">
                {project.systemsInstalled.map((sys) => (
                  <li key={sys} className="flex items-start gap-2">
                    <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                    <span>{sys}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Client Testimonial */}
            <div className="border border-[#1C1F24] bg-white p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
                Client Testimonial [Placeholder]
              </p>
              <p className="text-xs font-semibold text-[#1C1F24]">
                {project.outcomeMetric}
              </p>
              <blockquote className="text-sm text-[#1C1F24] leading-relaxed">
                “{project.testimonial.quote}”
              </blockquote>
              <div className="pt-3 border-t border-[#E3E1DC]">
                <p className="text-sm font-semibold text-[#1C1F24]">
                  {project.testimonial.author}
                </p>
                <p className="text-xs text-[#5B6470]">
                  {project.testimonial.role} · {project.testimonial.company}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-[#F7F6F3] py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-section text-[#1C1F24]">More Projects</h2>
            <Link
              to="/projects"
              className="text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors"
            >
              View all projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="group bg-white border border-[#E3E1DC] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E3E1DC]">
                  <SiteImage
                    src={item.image}
                    alt={item.imageAlt}
                    width={480}
                    height={360}
                    variant={item.illustration}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#5B6470] mb-1">
                    {item.sector} · {item.year}
                  </p>
                  <h3 className="font-display text-xl text-[#1C1F24] group-hover:text-[#C83E1C]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand contextItem={`Project reference: ${project.title}`} />
        </div>
      </section>
    </>
  );
}
