import Link from 'next/link';
import { notFound } from 'next/navigation';
import SEO from '@/components/SEO';
import { cropReportsData, getCropReportBySlug } from '@/data/cropReports';
import { getProductBySlug } from '@/data/products';

export async function generateStaticParams() {
  return cropReportsData.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const report = getCropReportBySlug(resolvedParams?.slug);
  if (!report) return {};

  return {
    title: report.seoTitle,
    description: report.description,
    openGraph: {
      title: report.seoTitle,
      description: report.description,
      type: 'article',
    },
    alternates: {
      canonical: `/crop-reports/${report.slug}`,
    },
  };
}

export default async function CropReportDetailPage({ params }) {
  const resolvedParams = await params;
  const report = getCropReportBySlug(resolvedParams?.slug);
  if (!report) notFound();

  const reportUrl = `https://www.aivaenterprises.com/crop-reports/${report.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": report.title,
    "description": report.description,
    "datePublished": report.publishedAt,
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
    "mainEntityOfPage": reportUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivaenterprises.com/" },
      { "@type": "ListItem", "position": 2, "name": "Crop Reports", "item": "https://www.aivaenterprises.com/crop-reports" },
      { "@type": "ListItem", "position": 3, "name": report.title, "item": reportUrl },
    ],
  };

  return (
    <>
      <SEO jsonLd={[articleSchema, breadcrumbSchema]} />
      <article className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ marginBottom: '28px' }}>
            <Link href="/crop-reports" style={{ color: 'var(--c-mango)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>
              &larr; Back to All Crop Reports
            </Link>
          </div>

          <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, fontSize: '0.8rem', marginBottom: '12px' }}>
            {report.commodity} · {report.growingRegions}
          </p>
          <h1 className="section-title text-light" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', lineHeight: 1.2, marginBottom: '18px' }}>
            {report.title}
          </h1>
          <p className="text-light-dim" style={{ fontSize: '1.08rem', lineHeight: 1.7, marginBottom: '32px' }}>
            {report.summary}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '40px' }}>
            {report.metrics.map((m, idx) => (
              <div key={idx} style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>{m.label}</p>
                <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500, margin: 0 }}>{m.value}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: '30px', marginBottom: '48px' }}>
            {report.sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-light" style={{ fontSize: '1.45rem', marginBottom: '12px' }}>
                  {section.heading}
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.75, fontSize: '1rem' }}>
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div style={{ padding: '28px', borderRadius: '12px', background: 'var(--c-dark-grey)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '36px' }}>
            <h2 className="text-light" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>
              Products Covered in This Crop Report
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {report.relatedProductSlugs.map((slug) => {
                const prod = getProductBySlug(slug);
                if (!prod) return null;
                return (
                  <Link key={slug} href={`/products/${slug}`} className="btn btn-outline">
                    {prod.name}
                  </Link>
                );
              })}
              {report.extraLinks?.map((el) => (
                <Link key={el.href} href={el.href} className="btn btn-outline">
                  {el.label}
                </Link>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center', padding: '32px 24px', borderRadius: '12px', background: 'rgba(244, 163, 0, 0.08)', border: '1px solid rgba(244, 163, 0, 0.25)' }}>
            <h2 className="text-light" style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
              Lock In Your Seasonal Container Allocation
            </h2>
            <p className="text-light-dim" style={{ marginBottom: '20px' }}>
              Request a custom FOB/CIF quote, pre-shipment sample, and batch COA from our Navi Mumbai export desk.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
