import Link from 'next/link';
import SEO from '@/components/SEO';
import { cropReportsData } from '@/data/cropReports';

export const metadata = {
  title: 'Crop Reports & Market Intelligence | AIVA Enterprises',
  description: 'Seasonal Indian fruit harvest and crop reports for Alphonso, Kesar, and Totapuri mango, Cavendish banana, and guava — covering Brix outlook and bulk export supply.',
  openGraph: {
    title: 'Crop Reports & Market Intelligence | AIVA Enterprises',
    description: 'Seasonal Indian fruit harvest and crop reports for Alphonso, Kesar, and Totapuri mango, Cavendish banana, and guava — covering Brix outlook and bulk export supply.',
  },
  alternates: {
    canonical: '/crop-reports',
  },
};

export default function CropReportsIndexPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Crop Reports & Market Intelligence",
    "description": metadata.description,
    "url": "https://www.aivaenterprises.com/crop-reports",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": cropReportsData.map((r, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "url": `https://www.aivaenterprises.com/crop-reports/${r.slug}`,
        "name": r.title,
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
              Market Intelligence · Harvest &amp; Supply Outlook
            </p>
            <h1 className="section-title text-light" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '16px' }}>
              Indian Fruit Crop Reports
            </h1>
            <p className="text-light-dim" style={{ maxWidth: '720px', margin: '0 auto', lineHeight: 1.7 }}>
              Procurement intelligence on Indian mango, banana, and guava harvest windows, Brix quality outlook,
              and bulk aseptic &amp; IQF container availability for global food and beverage manufacturers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px' }}>
            {cropReportsData.map((report) => (
              <Link
                key={report.slug}
                href={`/crop-reports/${report.slug}`}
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
                  <span style={{ color: 'var(--c-mango)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', display: 'block', marginBottom: '10px' }}>
                    {report.commodity} · {report.seasonWindow}
                  </span>
                  <h2 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.35, marginBottom: '12px' }}>
                    {report.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
                    {report.summary}
                  </p>
                </div>
                <span style={{ color: 'var(--c-mango)', fontSize: '0.9rem', fontWeight: 600 }}>
                  Read Crop Report &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
