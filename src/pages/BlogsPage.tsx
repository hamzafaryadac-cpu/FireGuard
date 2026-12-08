import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BlogCategory } from '@/content/blogs';
import { SeoHead } from '@/src/components/SeoHead';
import { PageHero } from '@/src/components/PageHero';
import { FloatingFramedImage } from '@/src/components/FloatingFramedImage';
import { SiteImage } from '@/src/components/SiteImage';
import { SkeletonGrid } from '@/src/components/SkeletonGrid';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';

export function BlogsPage() {
  const [category, setCategory] = useState<'All' | BlogCategory>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [subError, setSubError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  const filteredPosts =
    category === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === category);

  const handleCategory = (cat: 'All' | BlogCategory) => {
    setIsLoading(true);
    setCategory(cat);
    setTimeout(() => setIsLoading(false), 150);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubError('Please enter a valid work or personal email address.');
      return;
    }
    setSubError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <SeoHead
        title="Fire Safety Briefings & Engineering Guides | Fire Guard Blog"
        description="Practical field articles on NFPA 25 sprinkler inspections, extinguisher class selection, addressable fire alarm upgrades, and hydrant testing."
        path="/blogs"
      />

      {/* 1. Page Hero */}
      <PageHero
        kicker="Technical Briefings"
        title="Field Guides for Facility & Safety Managers"
        description="Clear, practical notes from Fire Guard engineers covering compliance schedules, hardware selection, and inspection readiness."
        breadcrumbCurrent="Blogs"
      />

      {/* 2. Featured Post */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <FloatingFramedImage
              src={featuredPost.image}
              alt={featuredPost.imageAlt}
              width={680}
              height={500}
              variant="blog-guide"
              offsetSide="right"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs text-[#5B6470]">
              <span className="font-semibold text-[#C83E1C]">Featured · {featuredPost.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{featuredPost.publishedAt}</span>
              <span aria-hidden="true"> · </span>
              <span>{featuredPost.readTime}</span>
            </p>
            <h2 className="font-display text-section text-[#1C1F24]">{featuredPost.title}</h2>
            <p className="text-base text-[#5B6470] leading-relaxed">{featuredPost.excerpt}</p>
            <div className="pt-2">
              <Link
                to={`/blogs/${featuredPost.slug}`}
                className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-3 bg-[#1C1F24] hover:bg-[#C83E1C] text-white text-sm font-semibold transition-colors"
              >
                <span>Read full briefing</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Post Grid with Category Filter */}
      <section className="bg-[#F7F6F3] py-14 sm:py-18 border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-section text-[#1C1F24]">All Articles</h2>

            <div className="flex flex-wrap gap-1.5 bg-white border border-[#E3E1DC] p-1">
              {(['All', 'Compliance', 'Hardware Guide', 'Maintenance'] as const).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategory(cat)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1F24] text-white'
                        : 'text-[#5B6470] hover:text-[#1C1F24]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {isLoading ? (
            <SkeletonGrid count={4} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group bg-white border border-[#E3E1DC] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="block aspect-[4/3] overflow-hidden border-b border-[#E3E1DC]"
                    >
                      <SiteImage
                        src={post.image}
                        alt={post.imageAlt}
                        width={520}
                        height={390}
                        variant="blog-guide"
                        className="w-full h-full"
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="p-6">
                      <p className="text-xs text-[#5B6470] mb-2">
                        <span className="font-semibold text-[#C83E1C]">{post.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.publishedAt}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.readTime}</span>
                      </p>
                      <h3 className="font-display text-2xl text-[#1C1F24] mb-2.5">
                        <Link
                          to={`/blogs/${post.slug}`}
                          className="hover:text-[#C83E1C] transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#5B6470] leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1F24] hover:text-[#C83E1C]"
                    >
                      <span>Read article</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Compliance Briefing Signup */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E3E1DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border border-[#E3E1DC] bg-[#F7F6F3] p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-1.5">
                Quarterly Compliance Dispatch
              </p>
              <h2 className="font-display text-3xl text-[#1C1F24] mb-2">
                Receive Seasonal Fire Inspection Checklists
              </h2>
              <p className="text-sm text-[#5B6470]">
                One concise technical briefing per quarter covering NFPA updates and inspection prep. (Demo form — no backend mailing list connected.)
              </p>
            </div>

            <div className="md:col-span-5">
              {subscribed ? (
                <div className="bg-white border border-[#1C1F24] p-4 text-sm text-[#1C1F24]">
                  Subscribed for preview confirmation. Connect your mailing provider when deploying to production.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                  <label htmlFor="fg-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="fg-newsletter-email"
                    type="email"
                    placeholder="facility@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subError) setSubError('');
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 bg-white border border-[#E3E1DC] text-sm text-[#1C1F24] focus:border-[#1C1F24] focus:outline-none"
                  />
                  {subError && <p className="text-xs font-medium text-[#B93A1A]">{subError}</p>}
                  <button
                    type="submit"
                    className="w-full min-h-[44px] px-4 py-2.5 bg-[#1C1F24] hover:bg-[#C83E1C] text-white text-sm font-semibold transition-colors"
                  >
                    Subscribe to Briefings
                  </button>
                </form>
              )}
            </div>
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
