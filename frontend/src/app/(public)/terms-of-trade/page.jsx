import Link from 'next/link';
import SEO from '@/components/SEO';

export const metadata = {
  title: 'Terms of Trade | AIVA Enterprises',
  description: 'B2B export Terms of Trade for AIVA Enterprises covering quote-only orders, Incoterms (FOB, CIF, CFR), MOQ, and quality documentation.',
  alternates: {
    canonical: '/terms-of-trade',
  },
};

export default function TermsOfTradePage() {
  return (
    <>
      <SEO jsonLd={[{ "@context": "https://schema.org", "@type": "WebPage", "name": "Terms of Trade | AIVA Enterprises", "url": "https://www.aivaenterprises.com/terms-of-trade" }]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <h1 className="section-title text-light" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            Terms of Trade
          </h1>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '24px' }}>
            AIVA Enterprises operates strictly as a B2B bulk agro-ingredient supplier and exporter. All commercial
            transactions are governed by formal proforma invoices and mutually agreed export contracts.
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>1. Quote-Only Commercial Pricing</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '20px' }}>
            Due to seasonal harvest variations, packaging preferences, container volumes, and ocean freight fluctuations,
            AIVA Enterprises does not publish fixed retail prices online. Every order is custom-quoted per specification.
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>2. Incoterms, MOQ &amp; Lead Times</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '20px' }}>
            Standard shipments are offered under FOB (Nhava Sheva / Mundra), CIF, or CFR Incoterms. Minimum Order
            Quantity is typically 1 × 20ft FCL (80 aseptic drums / ~17.2–18.4 MT) or 1 × 20ft reefer container
            (10–12 MT for IQF products, with mixed-SKU options available).
          </p>
          <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>3. Quality &amp; Export Documentation</h2>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '28px' }}>
            Every consignment is accompanied by batch-specific Certificate of Analysis (COA), Bill of Lading,
            Phytosanitary Certificate, Certificate of Origin, and applicable APEDA, FSSAI, Halal, or Kosher documents.
          </p>
          <Link href="/contact" className="btn btn-primary">Request Formal Quotation</Link>
        </div>
      </section>
    </>
  );
}
