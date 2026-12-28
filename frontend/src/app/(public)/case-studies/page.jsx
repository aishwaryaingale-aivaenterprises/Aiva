import Link from 'next/link';
import SEO from '@/components/SEO';

export const metadata = {
  title: 'B2B Export Supply-Chain Case Studies | AIVA Enterprises',
  description: 'Explore how AIVA Enterprises executes bulk aseptic fruit pulp, high-Brix concentrate, and -18°C IQF cold-chain export workflows for global food & beverage manufacturers.',
  openGraph: {
    title: 'B2B Export Supply-Chain Case Studies | AIVA Enterprises',
    description: 'Explore how AIVA Enterprises executes bulk aseptic fruit pulp, high-Brix concentrate, and -18°C IQF cold-chain export workflows for global food & beverage manufacturers.',
  },
  alternates: {
    canonical: '/case-studies',
  },
};

const CASE_STUDIES = [
  {
    tag: 'Aseptic Fruit Pulps · Beverage Bottling',
    title: 'Standardizing 215 kg Aseptic Mango Pulp Supply for Year-Round RTD Beverage Lines',
    challenge: 'RTD juice and nectar bottlers face seasonal Brix fluctuations and costly refrigerated storage when sourcing fresh or frozen mango puree.',
    solution: 'AIVA coordinates peak-season Ratnagiri Alphonso (16°–18° Brix) and Chittoor Totapuri (14°–16° Brix) processing through 70 MT/day aseptic lines, packing sterile puree into 215 kg bag-in-drum containers (80 drums per 20ft FCL) with 24-month ambient stability.',
    outcome: 'Eliminates reefer freight on single-strength pulp, delivers batch-consistent Bostwick viscosity and Brix across shipments, and includes full COA + Phytosanitary clearance.',
    links: [
      { href: '/products/alphonso-mango-pulp', label: 'Alphonso Mango Pulp' },
      { href: '/products/totapuri-mango-pulp', label: 'Totapuri Mango Pulp' },
    ],
  },
  {
    tag: 'High-Brix Concentrates · Freight Optimization',
    title: 'Cutting Ocean Freight Cost per Liter Using 28°–30° Brix Aseptic Concentrates',
    challenge: 'International beverage and dairy manufacturers shipping single-strength fruit purees over long ocean routes pay freight on natural water weight.',
    solution: 'By supplying vacuum-evaporated Totapuri Mango Concentrate (28° Min Brix), White Guava Concentrate (20° Min Brix), and Banana Concentrate (30° Min Brix) in 215 kg aseptic drums, AIVA concentrates fruit solids into standard 20ft dry FCL loads.',
    outcome: 'Significantly increases finished-beverage yield per container while preserving natural flavour and colour for automated bottling lines.',
    links: [
      { href: '/products/totapuri-mango-concentrate', label: 'Totapuri Mango Concentrate' },
      { href: '/products/banana-concentrate', label: 'Banana Concentrate' },
    ],
  },
  {
    tag: 'IQF Cold-Chain · QSR & HoReCa Distribution',
    title: 'Mixed-SKU -18°C Reefer Consolidation for Foodservice & Ready-Meal Kitchens',
    challenge: 'Foodservice distributors and QSR kitchens often need multiple frozen vegetable, fry, and herb SKUs without committing to a full 20ft reefer for each item.',
    solution: 'AIVA consolidates IQF Green Peas, Sweet Corn, Okra, 6mm/9mm French Fries, Onion Dices, and IQF Mint/Coriander into 10 kg and 20 kg poly-lined cartons inside -18°C mixed reefer containers departing Nhava Sheva (JNPT).',
    outcome: 'Delivers zero-prep portion control, 24-month frozen shelf life, and single-consignment customs clearance with full BRCGS/FSSC 22000 & APEDA documentation.',
    links: [
      { href: '/products/6mm-french-fries', label: '6mm French Fries' },
      { href: '/products/onion', label: 'IQF Onion Dices' },
      { href: '/products/okra', label: 'IQF Okra' },
    ],
  },
];

export default function CaseStudiesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "B2B Export Supply-Chain Case Studies",
    "description": metadata.description,
    "url": "https://www.aivaenterprises.com/case-studies",
  };

  return (
    <>
      <SEO jsonLd={[collectionSchema]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '1020px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '12px', fontSize: '0.85rem' }}>
              Proven Export Workflows · B2B Supply Chain
            </p>
            <h1 className="section-title text-light" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: '16px' }}>
              Bulk Export Supply-Chain Case Studies
            </h1>
            <p className="text-light-dim" style={{ maxWidth: '720px', margin: '0 auto', lineHeight: 1.7 }}>
              How AIVA Enterprises structures aseptic sterilization, high-Brix concentration, and -18°C IQF cold-chain
              consolidation for global beverage, dairy, and foodservice buyers.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '28px', marginBottom: '56px' }}>
            {CASE_STUDIES.map((cs, idx) => (
              <article
                key={idx}
                style={{
                  background: 'var(--c-dark-grey)',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p style={{ color: 'var(--c-mango)', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '10px' }}>
                  {cs.tag}
                </p>
                <h2 className="text-light" style={{ fontSize: '1.45rem', marginBottom: '18px' }}>
                  {cs.title}
                </h2>
                <div style={{ display: 'grid', gap: '12px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: '20px' }}>
                  <p style={{ margin: 0 }}><strong>Supply-Chain Challenge:</strong> {cs.challenge}</p>
                  <p style={{ margin: 0 }}><strong>AIVA Execution:</strong> {cs.solution}</p>
                  <p style={{ margin: 0 }}><strong>Operational Outcome:</strong> {cs.outcome}</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {cs.links.map((l) => (
                    <Link key={l.href} href={l.href} className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 14px' }}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/contact" className="btn btn-primary" style={{ marginRight: '12px' }}>
              Discuss Your Export Requirements
            </Link>
            <Link href="/why-aiva" className="btn btn-outline">
              Why Choose AIVA
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
