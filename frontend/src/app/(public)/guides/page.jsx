import Link from 'next/link';
import SEO from '@/components/SEO';
import { guidesData } from '@/data/guides';

export const metadata = {
  title: 'B2B Export Guides & Industry Insights | AIVA Enterprises',
  description: 'Technical guides on aseptic fruit pulp processing, IQF frozen fruit & vegetable cold-chain logistics, beverage concentrates, and global food export compliance.',
  openGraph: {
    title: 'B2B Export Guides & Industry Insights | AIVA Enterprises',
    description: 'Technical guides on aseptic fruit pulp processing, IQF frozen fruit & vegetable cold-chain logistics, beverage concentrates, and global food export compliance.',
  },
  alternates: {
    canonical: '/guides',
  },
};

export default function GuidesIndexPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "B2B Export Guides & Industry Insights",
    "description": metadata.description,
    "url": "https://www.aivaenterprises.com/guides",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": guidesData.map((g, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "url": `https://www.aivaenterprises.com/guides/${g.slug}`,
        "name": g.title,
      })),
    },
  };

  return (
    <>
      <SEO jsonLd={[collectionSchema]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '12px', fontSize: '0.85rem' }}>
              AIVA Knowledge Hub · B2B Food Processing &amp; Export
            </p>
            <h1 className="section-title text-light" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '16px' }}>
              Export Guides &amp; Technical Insights
            </h1>
            <p className="text-light-dim" style={{ maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
              Practical sourcing, formulation, and cold-chain guides for beverage manufacturers, dairy processors,
              foodservice buyers, and global importers sourcing aseptic pulps, concentrates, and IQF produce from India.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px' }}>
            {guidesData.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'var(--c-dark-grey)',
                  padding: '28px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ color: 'var(--c-mango)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em' }}>
                      {guide.category}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem' }}>
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.35, marginBottom: '12px' }}>
                    {guide.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
                    {guide.description}
                  </p>
                </div>
                <span style={{ color: 'var(--c-mango)', fontSize: '0.9rem', fontWeight: 600 }}>
                  Read Guide &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
