import Link from 'next/link';
import SEO from '@/components/SEO';

export const metadata = {
  title: 'Why Choose AIVA Enterprises for Bulk Food Export | India',
  description: 'Partner with AIVA Enterprises for bulk aseptic fruit pulps, high-Brix concentrates, and IQF produce — 70 MT/day capacity, Navi Mumbai port access, and 10+ certifications.',
  openGraph: {
    title: 'Why Choose AIVA Enterprises for Bulk Food Export | India',
    description: 'Partner with AIVA Enterprises for bulk aseptic fruit pulps, high-Brix concentrates, and IQF produce — 70 MT/day capacity, Navi Mumbai port access, and 10+ certifications.',
  },
  alternates: {
    canonical: '/why-aiva',
  },
};

export default function WhyAivaPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Bulk Aseptic Fruit Pulp, Concentrate & IQF Export Supply",
    "provider": {
      "@type": "Organization",
      "name": "AIVA Enterprises",
      "url": "https://www.aivaenterprises.com",
    },
    "areaServed": ["North America", "Europe", "Middle East", "Asia-Pacific", "Worldwide"],
    "serviceType": "B2B Bulk Agro Ingredient Manufacturing & Export",
    "description": metadata.description,
  };

  return (
    <>
      <SEO jsonLd={[serviceSchema]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '12px', fontSize: '0.85rem' }}>
              B2B Export Advantage · Navi Mumbai, India
            </p>
            <h1 className="section-title text-light" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '16px' }}>
              Why Choose AIVA for Bulk Export
            </h1>
            <p className="text-light-dim" style={{ maxWidth: '740px', margin: '0 auto', lineHeight: 1.7 }}>
              Global beverage bottlers, dairy processors, foodservice chains, and ingredient importers choose AIVA
              Enterprises for standardized specifications, port-side agility at Nhava Sheva (JNPT), and transparent
              quote-only B2B procurement.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '56px' }}>
            {[
              {
                title: '70 MT/Day Processing Capacity',
                body: 'High-throughput aseptic sterilization and IQF tunnel freezing allow AIVA to fulfill both single-container spot orders and multi-FCL annual supply contracts without seasonal bottlenecks.',
              },
              {
                title: 'Port-Side Advantage in Navi Mumbai',
                body: 'Headquartered in CBD Belapur, Navi Mumbai—minutes from Nhava Sheva (JNPT) and well-connected to Mundra—we reduce inland transit time, port dwell, and cold-chain risk.',
              },
              {
                title: '10+ Global Food Safety Standards',
                body: 'Our supply chain aligns with FSSAI, APEDA, BRCGS, FSSC 22000, ISO 22000, ISO 14001, GLOBALG.A.P., Halal, Kosher, SGF, and AQA—backed by batch-level COAs and Phytosanitary certificates.',
              },
              {
                title: 'Quote-Only Custom FCL & Mixed Loads',
                body: 'Every industrial buyer has unique Brix, packaging, and Incoterm needs. We quote custom FOB, CIF, and CFR container loads—including mixed IQF reefer containers—within 24 hours.',
              },
            ].map((item, idx) => (
              <div key={idx} style={{ background: 'var(--c-dark-grey)', padding: '28px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="text-light" style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--c-mango)' }}>
                  {item.title}
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.7, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--c-dark-grey)', padding: '32px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '48px' }}>
            <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              End-to-End B2B Procurement Workflow
            </h2>
            <ol style={{ margin: 0, paddingLeft: '20px', display: 'grid', gap: '12px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.65 }}>
              <li><strong>Specification Alignment:</strong> Share target Brix, acidity, cut size, packaging (215 kg aseptic drums or 10/20 kg IQF cartons), and destination port.</li>
              <li><strong>Sample &amp; COA Dispatch (3–5 Days):</strong> Receive lab-tested samples and a batch Certificate of Analysis for R&amp;D benchtop approval.</li>
              <li><strong>Production &amp; QA Clearance:</strong> Every production lot undergoes physicochemical, microbiological, and metal-detection verification.</li>
              <li><strong>FCL Container Dispatch (10–15 Days):</strong> Full export documentation—Bill of Lading, Phytosanitary, Certificate of Origin, Halal/Kosher—shipped via JNPT or Mundra.</li>
            </ol>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
            <Link href="/products" className="btn btn-outline">Explore Product Catalogue</Link>
            <Link href="/case-studies" className="btn btn-outline">View Export Case Studies</Link>
            <Link href="/crop-reports" className="btn btn-outline">Read Crop Reports</Link>
            <Link href="/contact" className="btn btn-primary">Request Custom Export Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
