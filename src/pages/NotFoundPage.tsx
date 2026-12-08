import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | Fire Guard"
        description="The page you requested could not be found on Fire Guard."
        path="/404"
      />
      <section className="bg-[#F7F6F3] py-20 sm:py-28 border-b border-[#E3E1DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display text-6xl sm:text-8xl font-bold text-[#E4572E] tabular-nums mb-4">
            404
          </p>
          <h1 className="font-display text-section text-[#1C1F24] mb-4">
            This fire safety page could not be located.
          </h1>
          <p className="text-base text-[#5B6470] leading-relaxed mb-8 max-w-xl">
            The link may have moved or been mistyped. Use the routes below to return to our certified equipment catalog, engineering services, or consultation desk.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#C83E1C] hover:bg-[#B93A1A] text-white text-sm font-semibold transition-colors"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center min-h-[46px] px-5 py-3 border border-[#1C1F24] bg-white hover:bg-[#F7F6F3] text-[#1C1F24] text-sm font-semibold transition-colors"
            >
              Browse Equipment
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center min-h-[46px] px-5 py-3 border border-[#1C1F24] bg-white hover:bg-[#F7F6F3] text-[#1C1F24] text-sm font-semibold transition-colors"
            >
              View Services
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center min-h-[46px] px-5 py-3 border border-[#1C1F24] bg-white hover:bg-[#F7F6F3] text-[#1C1F24] text-sm font-semibold transition-colors"
            >
              Contact Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
