import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory, PRODUCTS } from '@/content/products';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { SiteImage } from '@/src/components/SiteImage';
import { SkeletonGrid } from '@/src/components/SkeletonGrid';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const validCategory = PRODUCT_CATEGORIES.includes(initialCategory as ProductCategory)
    ? (initialCategory as ProductCategory)
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(validCategory);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { openBooking } = useWhatsAppBooking();

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat as ProductCategory)) {
      setSelectedCategory(paramCat as ProductCategory);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    setIsLoading(true);
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
    setTimeout(() => setIsLoading(false), 160);
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.shortSpec.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <SeoHead
        title="Certified Fire-Fighting Equipment | Fire Guard Catalog"
        description="Browse UL, FM, and EN certified fire extinguishers, addressable fire alarm panels, sprinkler heads, hose reels, fire pumps, and suppression racks. Enquire directly on WhatsApp."
        path="/products"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="Certified Hardware Catalog"
        title="Fire-Fighting Equipment Ready for Site Spec"
        description="Every item below is supplied with verifiable listing documentation and sized to your building’s hazard class during consultation. Select any product to enquire on WhatsApp."
        breadcrumbCurrent="Products"
      />

      {/* 2 & 3. Filter Controls + Product Grid */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E3E1DC]">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter equipment by category">
              {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1F24] border-[#1C1F24] text-white'
                        : 'bg-[#F7F6F3] border-[#E3E1DC] text-[#1C1F24] hover:border-[#1C1F24]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 stroke-[1.5] text-[#5B6470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search fire safety products"
                placeholder="Search model or standard..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-[#F7F6F3] border border-[#E3E1DC] text-sm text-[#1C1F24] placeholder:text-[#5B6470] focus:bg-white focus:border-[#1C1F24] focus:outline-none"
              />
            </div>
          </div>

          {isLoading ? (
            <SkeletonGrid count={4} />
          ) : filteredProducts.length === 0 ? (
            <div className="border border-[#E3E1DC] bg-[#F7F6F3] p-10 text-center space-y-3">
              <p className="font-display text-2xl text-[#1C1F24]">
                No matching hardware lines in this filter
              </p>
              <p className="text-sm text-[#5B6470]">
                We stock 244+ certified hardware SKUs [Placeholder count]. Reset filters or message us directly for custom specs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
                className="min-h-[44px] px-5 py-2.5 bg-[#1C1F24] text-white text-sm font-semibold"
              >
                Reset catalog filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.slug}
                  className="group flex flex-col justify-between bg-white border border-[#E3E1DC] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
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

                    <div className="p-5">
                      <p className="text-xs text-[#5B6470] mb-1.5">
                        {product.category} <span aria-hidden="true">·</span> {product.certifications[0]}
                      </p>
                      <h2 className="font-display text-xl text-[#1C1F24] mb-2">
                        <Link
                          to={`/products/${product.slug}`}
                          className="hover:text-[#C83E1C] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#5B6470] leading-snug">{product.shortSpec}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          serviceType: 'Equipment Enquiry',
                          contextItem: product.name,
                        })
                      }
                      className="group/btn inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white text-sm font-semibold transition-colors"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center justify-center w-full min-h-[40px] px-4 py-2 border border-[#E3E1DC] hover:border-[#1C1F24] text-xs font-semibold text-[#1C1F24] transition-colors"
                    >
                      View technical specs
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Bulk & Contractor Supply */}
      <section className="bg-[#F7F6F3] py-14 sm:py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E3E1DC] p-7">
            <h2 className="font-display text-2xl text-[#1C1F24] mb-2">
              Contractor &amp; Multi-Site Procurement
            </h2>
            <p className="text-sm text-[#5B6470] leading-relaxed">
              Need pallet quantities of extinguishers, branch valves, or 244+ catalog items [Placeholder count] for an active MEP tender? Send your bill of quantities via WhatsApp for batch lead times.
            </p>
          </div>
          <div className="bg-white border border-[#E3E1DC] p-7">
            <h2 className="font-display text-2xl text-[#1C1F24] mb-2">
              Submittal Packets &amp; Test Certificates
            </h2>
            <p className="text-sm text-[#5B6470] leading-relaxed">
              Every commercial supply order includes manufacturer datasheets, UL/FM listing references, and batch calibration tags needed for consultant or civil defense approval.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand serviceType="Equipment Enquiry" />
        </div>
      </section>
    </>
  );
}
