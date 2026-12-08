import { KeyboardEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Disc,
  Droplets,
  Flame,
  Gauge,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CONSULTATION_STEPS,
  HOME_STATS,
  SITE_CONFIG,
  SYSTEMS_COVERED,
  TESTIMONIALS,
  WHY_FIRE_GUARD_POINTS,
} from '@/content/site';
import { SERVICES } from '@/content/services';
import { PRODUCTS } from '@/content/products';
import { PROJECTS, ProjectSector } from '@/content/projects';
import { SeoHead } from '@/src/components/SeoHead';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { SiteImage } from '@/src/components/SiteImage';
import { CountUpStat } from '@/src/components/CountUpStat';
import { SectionReveal } from '@/src/components/SectionReveal';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

const SYSTEM_ICONS = {
  bell: Bell,
  droplets: Droplets,
  flame: Flame,
  gauge: Gauge,
  activity: Activity,
  disc: Disc,
  shield: ShieldCheck,
};

export function HomePage() {
  const { openBooking } = useWhatsAppBooking();
  const shouldReduceMotion = useReducedMotion();
  const [activeSector, setActiveSector] = useState<'All' | ProjectSector>('All');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const filteredProjects =
    activeSector === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.sector === activeSector);

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
  };

  return (
    <>
      <SeoHead
        title="Fire Guard | Professional Fire Safety Service & Certified Equipment"
        description="Gear up with certified hardware. Fire Guard supplies fire-fighting equipment, installations, inspections, and WhatsApp consultations for every building."
        path="/"
      />

      {/* SECTION 1: HERO */}
      <section className="bg-white border-b border-[#E3E1DC] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
                Fire Guard · Certified Equipment &amp; Life-Safety Engineering
              </p>

              <h1 className="font-display text-hero text-[#1C1F24]">
                Gear up with certified hardware. Protect every building.
              </h1>

              <p className="text-base sm:text-lg text-[#5B6470] max-w-xl leading-relaxed">
                From UL/FM listed extinguishers, pumps, and addressable alarm panels to full-building sprinkler commissioning and annual compliance inspections.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  to="/products"
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors whitespace-nowrap"
                >
                  <span>Shop Equipment</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 border border-[#1C1F24] bg-white hover:bg-[#F7F6F3] text-[#1C1F24] font-semibold text-base transition-colors whitespace-nowrap"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FloatingFramedImage
                src="/images/hero/fire-protection-installation-01.jpg"
                alt="Fire Guard certified fire pump skid and sprinkler riser installation"
                width={800}
                height={600}
                variant="hero-installation"
                offsetSide="right"
                aspectClass="aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS STRIP */}
      <section className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-between border-b sm:border-b-0 sm:border-r last:border-0 border-[#E3E1DC] pb-6 sm:pb-0 sm:pr-6"
              >
                <p className="font-display text-5xl sm:text-6xl font-bold text-[#1C1F24]">
                  <CountUpStat value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-base font-medium text-[#1C1F24]">{stat.label}</p>
                {stat.note && (
                  <p className="mt-0.5 text-xs text-[#5B6470]">[{stat.note}]</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES OVERVIEW (tick-style corner borders) */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                  Core Capabilities
                </p>
                <h2 className="font-display text-section text-[#1C1F24]">
                  Services Built Around Building Compliance
                </h2>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors whitespace-nowrap"
              >
                <span>View all service scopes</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <SectionReveal key={service.slug} delay={idx * 0.04}>
                <Link
                  to={`/services/${service.slug}`}
                  className="tick-card group block h-full bg-white border border-[#E3E1DC] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <span aria-hidden="true" className="tick-corner tick-corner-tl" />
                  <span aria-hidden="true" className="tick-corner tick-corner-tr" />
                  <span aria-hidden="true" className="tick-corner tick-corner-bl" />
                  <span aria-hidden="true" className="tick-corner tick-corner-br" />

                  <div className="flex items-center justify-between text-xs text-[#5B6470] mb-4">
                    <span className="font-semibold text-[#C83E1C] tabular-nums">
                      0{idx + 1}. {service.category}
                    </span>
                    <span>{service.standards[0]}</span>
                  </div>

                  <h3 className="font-display text-2xl text-[#1C1F24] mb-3 group-hover:text-[#C83E1C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#5B6470] leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1F24]">
                    <span>Inspect service scope</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PRODUCTS */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                  Certified Equipment Catalog
                </p>
                <h2 className="font-display text-section text-[#1C1F24]">
                  Featured Fire-Fighting Hardware
                </h2>
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors whitespace-nowrap"
              >
                <span>Browse full catalog ({PRODUCTS.length} featured lines)</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <SectionReveal key={product.slug} delay={idx * 0.05}>
                <article className="group h-full flex flex-col bg-white border border-[#E3E1DC] transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <Link
                    to={`/products/${product.slug}`}
                    className="block aspect-[4/3] overflow-hidden border-b border-[#E3E1DC]"
                  >
                    <SiteImage
                      src={product.image}
                      alt={product.imageAlt}
                      width={480}
                      height={360}
                      variant={product.illustration}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#5B6470] mb-1.5">
                        {product.category} <span aria-hidden="true">·</span> {product.certifications[0]}
                      </p>
                      <h3 className="font-display text-xl text-[#1C1F24] mb-2">
                        <Link
                          to={`/products/${product.slug}`}
                          className="hover:text-[#C83E1C] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#5B6470] leading-snug">
                        {product.shortSpec}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          serviceType: 'Equipment Enquiry',
                          contextItem: product.name,
                        })
                      }
                      className="group/btn inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 border border-[#1C1F24] text-[#1C1F24] hover:bg-[#1C1F24] hover:text-white text-sm font-semibold transition-colors"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SYSTEMS WE COVER */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Full-Facility Scope
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                Systems We Supply, Install &amp; Service
              </h2>
            </div>
          </SectionReveal>

          {/* Horizontal scroll strip on mobile, multi-column grid on desktop */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {SYSTEMS_COVERED.map((sys) => {
              const Icon = SYSTEM_ICONS[sys.iconKey];
              return (
                <Link
                  key={sys.id}
                  to={sys.href}
                  className="group snap-start shrink-0 w-[250px] sm:w-[270px] md:w-auto bg-[#F7F6F3] hover:bg-white border border-[#E3E1DC] p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="w-5 h-5 stroke-[1.5] text-[#C83E1C]" />
                      <span className="text-xs text-[#5B6470]">{sys.standard}</span>
                    </div>
                    <h3 className="font-display text-2xl text-[#1C1F24] mb-2">
                      {sys.name}
                    </h3>
                    <p className="text-sm text-[#5B6470] leading-relaxed">
                      {sys.shortDesc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1F24] group-hover:text-[#C83E1C] transition-colors">
                    <span>Explore hardware</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW A CONSULTATION WORKS */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Engineering Workflow
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                How a Fire Guard Consultation Works
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTATION_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white border border-[#E3E1DC] p-6"
              >
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : idx * 0.1 + 0.05,
                  }}
                  className="font-display text-4xl font-bold text-[#E4572E] tabular-nums mb-3"
                >
                  {item.step}
                </motion.p>
                <h3 className="font-display text-2xl text-[#1C1F24] mb-2">{item.title}</h3>
                <p className="text-sm text-[#5B6470] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: RECENT PROJECTS */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                Field Installations
              </p>
              <h2 className="font-display text-section text-[#1C1F24]">
                Recent Commissioning &amp; Retrofit Projects
              </h2>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C] transition-colors mt-2"
              >
                <span>View all projects &amp; testimonials</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by sector"
              className="flex flex-wrap items-center gap-1.5 bg-[#F7F6F3] border border-[#E3E1DC] p-1"
            >
              {(['All', 'Commercial', 'Residential', 'Industrial'] as const).map((sector) => {
                const active = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSector(sector)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1F24] text-white'
                        : 'text-[#5B6470] hover:text-[#1C1F24]'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group relative block border border-[#E3E1DC] bg-white overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <SiteImage
                    src={project.image}
                    alt={project.imageAlt}
                    width={600}
                    height={450}
                    variant={project.illustration}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {/* Scrim-backed caption reveal on desktop hover, always legible at bottom */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#1C1F24]/92 text-white p-4 translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0 lg:group-focus-within:translate-y-0 transition-transform duration-200">
                    <p className="text-xs text-[#F5A524] font-semibold mb-1">
                      {project.sector} · {project.year}
                    </p>
                    <p className="text-xs text-[#E3E1DC] leading-relaxed">{project.scope}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs text-[#5B6470] mb-1">
                    {project.sector} <span aria-hidden="true">·</span> {project.location}
                  </p>
                  <h3 className="font-display text-xl text-[#1C1F24] group-hover:text-[#C83E1C] transition-colors">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY FIRE GUARD */}
      <section className="bg-[#F7F6F3] py-16 sm:py-20 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <FloatingFramedImage
                src="/images/about/fire-guard-engineering-team-01.jpg"
                alt="Fire Guard certified field engineers inspecting sprinkler risers"
                width={680}
                height={520}
                variant="service-inspection"
                offsetSide="left"
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                  Compliance &amp; Accountability
                </p>
                <h2 className="font-display text-section text-[#1C1F24]">
                  Why Facility Teams Standardize on Fire Guard
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_FIRE_GUARD_POINTS.map((point) => (
                  <div key={point.title} className="bg-white border border-[#E3E1DC] p-5">
                    <h3 className="font-display text-xl text-[#1C1F24] mb-1.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-[#5B6470] leading-relaxed">{point.detail}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#E3E1DC] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Service Response Time
                  </p>
                  <p className="mt-1 font-medium text-[#1C1F24]">{SITE_CONFIG.responseTime}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Coverage Area
                  </p>
                  <p className="mt-1 font-medium text-[#1C1F24]">{SITE_CONFIG.coverageArea}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS + FINAL CTA BAND */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div
            tabIndex={0}
            onKeyDown={handleSliderKeyDown}
            aria-roledescription="carousel"
            aria-label="Client testimonials (use left and right arrow keys to cycle)"
            className="focus:outline-none"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
                  Client Feedback [Placeholder Testimonials]
                </p>
                <h2 className="font-display text-section text-[#1C1F24]">
                  Trusted Across Warehouses, Towers &amp; Clinics
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] hover:border-[#1C1F24] text-[#1C1F24] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] hover:border-[#1C1F24] text-[#1C1F24] transition-colors"
                >
                  <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item, idx) => {
                const isHighlighted = idx === testimonialIndex;
                return (
                  <article
                    key={item.id}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`cursor-pointer border p-6 flex flex-col justify-between transition-all duration-200 ${
                      isHighlighted
                        ? 'border-[#1C1F24] bg-[#F7F6F3]'
                        : 'border-[#E3E1DC] bg-white hover:border-[#5B6470]'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#C83E1C] mb-3">
                        {item.outcome}
                      </p>
                      <blockquote className="text-sm text-[#1C1F24] leading-relaxed">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E3E1DC]">
                      <p className="text-sm font-semibold text-[#1C1F24]">{item.author}</p>
                      <p className="text-xs text-[#5B6470]">
                        {item.role} · {item.company}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <FinalCtaBand />
        </div>
      </section>
    </>
  );
}
