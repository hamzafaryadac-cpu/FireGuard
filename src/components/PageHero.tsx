import { Link } from 'react-router-dom';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbCurrent: string;
}

export function PageHero({ kicker, title, description, breadcrumbCurrent }: PageHeroProps) {
  return (
    <section className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#5B6470] flex items-center gap-2">
          <Link to="/" className="hover:text-[#1C1F24] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1C1F24] font-medium">{breadcrumbCurrent}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
          {kicker}
        </p>
        <h1 className="font-display text-hero text-[#1C1F24] max-w-4xl">{title}</h1>
        <p className="mt-4 text-base sm:text-lg text-[#5B6470] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
