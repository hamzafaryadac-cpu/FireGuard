import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '@/content/services';
import { SeoHead } from '@/src/components/SeoHead';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useWhatsAppBooking();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-section text-[#1C1F24] mb-4">Service Not Found</h1>
        <p className="text-[#5B6470] mb-6">
          The requested service scope could not be found. Browse all available engineering services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1F24] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          <span>Back to Services</span>
        </Link>
      </section>
    );
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${service.title} | Fire Guard Services`}
        description={service.summary}
        path={`/services/${service.slug}`}
        schemaType="Service"
        schemaData={{
          name: service.title,
          description: service.summary,
        }}
      />

      <section className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6470] hover:text-[#1C1F24] mb-6"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C]">
                {service.category} · {service.standards.join(' / ')}
              </p>
              <h1 className="font-display text-hero text-[#1C1F24]">{service.title}</h1>
              <p className="text-base sm:text-lg text-[#5B6470] leading-relaxed">
                {service.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking({ serviceType: service.title })}
                  className="group inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors"
                >
                  <span>Book Consultation on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <FloatingFramedImage
                src={service.image}
                alt={service.imageAlt}
                width={640}
                height={480}
                variant={service.illustrationType}
                offsetSide="right"
                aspectClass="aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-section text-[#1C1F24]">Engineering Approach</h2>
            {service.overviewParagraphs.map((para) => (
              <p key={para} className="text-base text-[#5B6470] leading-relaxed">
                {para}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="font-display text-2xl text-[#1C1F24] mb-4">
                Key Field Verification Checklist
              </h3>
              <ul className="space-y-3">
                {service.checklist.map((item) => (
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
              <h3 className="font-display text-2xl text-[#1C1F24]">Service Specifications</h3>
              <dl className="divide-y divide-[#E3E1DC] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5B6470]">Category</dt>
                  <dd className="font-medium text-[#1C1F24] text-right">{service.category}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5B6470]">Cadence</dt>
                  <dd className="font-medium text-[#1C1F24] text-right">{service.cadence}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5B6470]">Standards</dt>
                  <dd className="font-medium text-[#1C1F24] text-right">
                    {service.standards.join(', ')}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[#5B6470] mb-1">Ideal Facilities</dt>
                  <dd className="font-medium text-[#1C1F24]">{service.idealFor}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#F7F6F3] py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-8">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group bg-white border border-[#E3E1DC] p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <p className="text-xs font-semibold text-[#C83E1C] mb-2">{rel.category}</p>
                <h3 className="font-display text-2xl text-[#1C1F24] mb-2 group-hover:text-[#C83E1C]">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#5B6470]">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand serviceType={service.title} />
        </div>
      </section>
    </>
  );
}
