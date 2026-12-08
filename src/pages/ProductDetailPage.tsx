import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PRODUCTS } from '@/content/products';
import { SeoHead } from '@/src/components/SeoHead';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { SiteImage } from '@/src/components/SiteImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';
import { useWhatsAppBooking } from '@/src/components/WhatsAppContext';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openBooking } = useWhatsAppBooking();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-section text-[#1C1F24] mb-4">Product Not Found</h1>
        <p className="text-[#5B6470] mb-6">
          This equipment line is not in the current catalog view. Browse all fire-fighting equipment below.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1F24] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          <span>Back to Products</span>
        </Link>
      </section>
    );
  }

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${product.name} | Fire Guard Hardware`}
        description={product.overview}
        path={`/products/${product.slug}`}
        schemaType="Product"
        schemaData={{
          name: product.name,
          category: product.category,
          description: product.overview,
        }}
      />

      <section className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6470] hover:text-[#1C1F24] mb-6"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span>Back to Product Catalog</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <FloatingFramedImage
                src={product.image}
                alt={product.imageAlt}
                width={720}
                height={540}
                variant={product.illustration}
                offsetSide="left"
                aspectClass="aspect-[4/3]"
                loading="eager"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs text-[#5B6470]">
                <span className="font-semibold text-[#C83E1C]">{product.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{product.certifications.join(' · ')}</span>
              </p>

              <h1 className="font-display text-hero text-[#1C1F24]">{product.name}</h1>

              <p className="text-base text-[#5B6470] leading-relaxed">{product.overview}</p>

              <div className="pt-2">
                <h2 className="font-display text-xl text-[#1C1F24] mb-2.5">
                  Recommended Applications
                </h2>
                <ul className="space-y-2">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2 text-sm text-[#1C1F24]">
                      <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      serviceType: 'Equipment Enquiry',
                      contextItem: product.name,
                    })
                  }
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors"
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Spec Table */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E3E1DC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-6">
            Technical Specifications
          </h2>
          <div className="border border-[#E3E1DC] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F6F3] border-b border-[#E3E1DC]">
                  <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Parameter
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#5B6470]">
                    Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E1DC] text-sm">
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="py-3.5 px-5 font-medium text-[#1C1F24] w-2/5">
                      {row.label}
                    </th>
                    <td className="py-3.5 px-5 text-[#5B6470] tabular-nums">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#F7F6F3] py-16 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-section text-[#1C1F24] mb-8">Related Hardware</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group bg-white border border-[#E3E1DC] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E3E1DC]">
                  <SiteImage
                    src={item.image}
                    alt={item.imageAlt}
                    width={420}
                    height={315}
                    variant={item.illustration}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#5B6470] mb-1">{item.category}</p>
                  <h3 className="font-display text-xl text-[#1C1F24] group-hover:text-[#C83E1C]">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand serviceType="Equipment Enquiry" contextItem={product.name} />
        </div>
      </section>
    </>
  );
}
