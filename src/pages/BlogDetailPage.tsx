import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { BLOG_POSTS } from '@/content/blogs';
import { SeoHead } from '@/src/components/SeoHead';
import { SiteImage } from '@/src/components/SiteImage';
import { FinalCtaBand } from '@/src/components/FinalCtaBand';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-section text-[#1C1F24] mb-4">Article Not Found</h1>
        <p className="text-[#5B6470] mb-6">
          The requested briefing could not be found. Explore all technical articles below.
        </p>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1C1F24] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          <span>Back to Blogs</span>
        </Link>
      </section>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SeoHead
        title={`${post.title} | Fire Guard Briefings`}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        schemaType="Article"
        schemaData={{
          headline: post.title,
          datePublished: post.publishedAt,
          author: { '@type': 'Organization', name: post.author },
        }}
      />

      <article className="bg-white">
        <header className="bg-[#F7F6F3] border-b border-[#E3E1DC] py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6470] hover:text-[#1C1F24] mb-6"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
              <span>All Technical Briefings</span>
            </Link>

            <p className="text-xs text-[#5B6470] mb-3">
              <span className="font-semibold text-[#C83E1C]">{post.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{post.publishedAt}</span>
              <span aria-hidden="true"> · </span>
              <span>{post.readTime}</span>
              <span aria-hidden="true"> · </span>
              <span>{post.author}</span>
            </p>

            <h1 className="font-display text-hero text-[#1C1F24] mb-4">{post.title}</h1>
            <p className="text-lg text-[#5B6470] leading-relaxed">{post.excerpt}</p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="border border-[#E3E1DC] aspect-[16/9]">
            <SiteImage
              src={post.image}
              alt={post.imageAlt}
              width={960}
              height={540}
              variant="blog-guide"
              className="w-full h-full"
              loading="eager"
            />
          </div>

          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-3xl text-[#1C1F24]">{sec.heading}</h2>
                {sec.body.map((para) => (
                  <p key={para} className="text-base text-[#5B6470] leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="bg-[#F7F6F3] border border-[#E3E1DC] p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#1C1F24] mb-4">Key Compliance Takeaways</h2>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-[#1C1F24]">
                  <Check className="w-4 h-4 stroke-[1.5] text-[#C83E1C] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <section className="bg-[#F7F6F3] py-14 border-y border-[#E3E1DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-[#1C1F24] mb-6">Continue Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blogs/${item.slug}`}
                className="bg-white border border-[#E3E1DC] p-6 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <p className="text-xs text-[#C83E1C] font-semibold mb-2">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="font-display text-2xl text-[#1C1F24]">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinalCtaBand />
        </div>
      </section>
    </>
  );
}
