import Link from 'next/link';
import { notFound } from 'next/navigation';
import SEO from '@/components/SEO';
import { guidesData, getGuideBySlug } from '@/data/guides';

export async function generateStaticParams() {
  return guidesData.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const guide = getGuideBySlug(resolvedParams?.slug);
  if (!guide) return {};

  return {
    title: guide.seoTitle,
    description: guide.description,
    openGraph: {
      title: guide.seoTitle,
      description: guide.description,
      type: 'article',
    },
    twitter: {
      title: guide.seoTitle,
      description: guide.description,
    },
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }) {
  const resolvedParams = await params;
  const guide = getGuideBySlug(resolvedParams?.slug);
  if (!guide) notFound();

  const guideUrl = `https://www.aivaenterprises.com/guides/${guide.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.description,
    "datePublished": guide.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "AIVA Enterprises",
      "url": "https://www.aivaenterprises.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "AIVA Enterprises",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.aivaenterprises.com/assets/images/products/newlogo.webp",
      },
    },
    "mainEntityOfPage": guideUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivaenterprises.com/" },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://www.aivaenterprises.com/guides" },
      { "@type": "ListItem", "position": 3, "name": guide.title, "item": guideUrl },
    ],
  };

  return (
    <>
      <SEO jsonLd={[articleSchema, breadcrumbSchema]} />
      <article className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ marginBottom: '32px' }}>
            <Link href="/guides" style={{ color: 'var(--c-mango)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>
              &larr; Back to All Guides
            </Link>
          </div>

          <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, fontSize: '0.8rem', marginBottom: '12px' }}>
            {guide.category} · {guide.readTime}
          </p>
          <h1 className="section-title text-light" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', lineHeight: 1.2, marginBottom: '20px' }}>
            {guide.title}
          </h1>
          <p className="text-light-dim" style={{ fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '40px' }}>
            {guide.description}
          </p>

          <div style={{ display: 'grid', gap: '32px', marginBottom: '48px' }}>
            {guide.sections.map((section, index) => (
              <section key={index}>
                <h2 className="text-light" style={{ fontSize: '1.45rem', marginBottom: '12px' }}>
                  {section.heading}
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.75, fontSize: '1rem' }}>
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {guide.specTable?.length > 0 && (
            <div style={{ padding: '28px', borderRadius: '12px', background: 'var(--c-dark-grey)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '36px' }}>
              <h2 className="text-light" style={{ fontSize: '1.3rem', marginBottom: '16px' }}>
                Key Export &amp; Technical Specifications
              </h2>
              <div style={{ display: 'grid', gap: '12px' }}>
                {guide.specTable.map((row, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '8px',
                      paddingBottom: '10px',
                      borderBottom: idx < guide.specTable.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    }}
                  >
                    <span style={{ color: 'var(--c-mango)', fontWeight: 600, fontSize: '0.92rem' }}>{row.param}</span>
                    <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.92rem' }}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {guide.checklist?.length > 0 && (
            <div style={{ padding: '28px', borderRadius: '12px', background: 'var(--c-dark-grey)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '40px' }}>
              <h2 className="text-light" style={{ fontSize: '1.3rem', marginBottom: '14px' }}>
                B2B Buyer Procurement Checklist
              </h2>
              <ul style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '10px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.65 }}>
                {guide.checklist.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {guide.relatedProducts?.length > 0 && (
            <div style={{ padding: '28px', borderRadius: '12px', background: 'var(--c-dark-grey)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '40px' }}>
              <h2 className="text-light" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>
                Related Export Products &amp; Categories
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {guide.relatedProducts.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.absolute ? `/${item.slug}` : item.slug === 'products' ? '/products' : `/products/${item.slug}`}
                    className="btn btn-outline"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', padding: '36px 24px', borderRadius: '12px', background: 'rgba(244, 163, 0, 0.08)', border: '1px solid rgba(244, 163, 0, 0.25)' }}>
            <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
              Ready to Source Bulk Fruit Pulps or IQF Produce?
            </h2>
            <p className="text-light-dim" style={{ marginBottom: '20px' }}>
              Request a Certificate of Analysis (COA), sample, or FOB/CIF export quote from our Navi Mumbai desk.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Request Export Quote
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
