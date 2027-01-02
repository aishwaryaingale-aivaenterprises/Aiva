import Link from 'next/link';
import SEO from '@/components/SEO';

const CERTIFICATIONS = [
  'FSSAI', 'APEDA', 'BRCGS', 'FSSC 22000', 'ISO 22000',
  'ISO 14001', 'GLOBALG.A.P.', 'Halal', 'Kosher', 'SGF',
];

export default function StandaloneProductPage({ product }) {
  const pageUrl = `https://www.aivaenterprises.com/${product.slug}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "category": product.category,
    "url": pageUrl,
    "brand": { "@type": "Brand", "name": "AIVA Enterprises" },
    "manufacturer": {
      "@type": "Organization",
      "name": "AIVA Enterprises",
      "url": "https://www.aivaenterprises.com",
    },
    "additionalProperty": [
      { "@type": "PropertyValue", "name": "Grade / Brix", "value": product.grade },
      { "@type": "PropertyValue", "name": "Packaging", "value": product.packaging },
      { "@type": "PropertyValue", "name": "Minimum Order Quantity", "value": product.moq },
      { "@type": "PropertyValue", "name": "Shelf Life", "value": product.shelfLife },
      { "@type": "PropertyValue", "name": "Certifications", "value": CERTIFICATIONS.join(', ') },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivaenterprises.com/" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.aivaenterprises.com/products" },
      { "@type": "ListItem", "position": 3, "name": product.name, "item": pageUrl },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": product.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <>
      <SEO jsonLd={[productJsonLd, breadcrumbJsonLd, faqJsonLd]} />
      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container" style={{ maxWidth: '980px', margin: '0 auto' }}>
          <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, fontSize: '0.82rem', marginBottom: '10px' }}>
            {product.category} · Bulk Export Supply (Quote-Only)
          </p>
          <h1 className="section-title text-light" style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', marginBottom: '16px' }}>
            {product.name}
          </h1>
          <p className="text-light-dim" style={{ fontSize: '1.08rem', lineHeight: 1.7, marginBottom: '32px' }}>
            {product.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '32px' }}>
            <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Grade / Brix</p>
              <p style={{ color: '#fff', fontSize: '0.98rem', fontWeight: 500, margin: 0 }}>{product.grade}</p>
            </div>
            <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Pack Size</p>
              <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500, margin: 0 }}>{product.packaging}</p>
            </div>
            <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Minimum Order (MOQ)</p>
              <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500, margin: 0 }}>{product.moq}</p>
            </div>
            <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Shelf Life</p>
              <p style={{ color: '#fff', fontSize: '0.98rem', fontWeight: 500, margin: 0 }}>{product.shelfLife}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '48px' }}>
            <Link href="/contact" className="btn btn-primary">Request Bulk Quote</Link>
            <a href="https://wa.me/918828177533" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              WhatsApp Export Desk
            </a>
            <a href="tel:+918828177533" className="btn btn-outline">Call +91-88281-77533</a>
          </div>

          <div style={{ display: 'grid', gap: '28px', marginBottom: '48px' }}>
            <section style={{ background: 'var(--c-dark-grey)', padding: '26px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
                What You Get with {product.name} &amp; Who It Is For
              </h2>
              <p className="text-light-dim" style={{ lineHeight: 1.7, margin: 0 }}>{product.whoItIsFor}</p>
            </section>

            <section style={{ background: 'var(--c-dark-grey)', padding: '26px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
                Specifications, Pack Sizes &amp; Minimum Order
              </h2>
              <p className="text-light-dim" style={{ lineHeight: 1.7, margin: 0 }}>{product.specsDetail}</p>
            </section>

            <section style={{ background: 'var(--c-dark-grey)', padding: '26px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
                Proof Buyers Check: Certificates, Countries &amp; Export Papers
              </h2>
              <p className="text-light-dim" style={{ lineHeight: 1.7, margin: 0 }}>
                Every consignment ships from Nhava Sheva (JNPT) or Mundra ports to North America, Europe, the Middle East,
                and Asia-Pacific with batch Certificate of Analysis (COA), Phytosanitary Certificate, Certificate of Origin,
                and compliance aligned with {CERTIFICATIONS.join(', ')}.
              </p>
            </section>

            <section style={{ background: 'var(--c-dark-grey)', padding: '26px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
                How to Ask for a Quote
              </h2>
              <p className="text-light-dim" style={{ lineHeight: 1.7, margin: 0 }}>
                Submit your required volume, packaging format, and destination port via our{' '}
                <Link href="/contact" style={{ color: 'var(--c-mango)' }}>contact form</Link>, email{' '}
                <a href="mailto:enquire@aivaenterprises.com" style={{ color: 'var(--c-mango)' }}>enquire@aivaenterprises.com</a>,
                or WhatsApp (+91-88281-77533). Our Navi Mumbai export desk replies within 24 business hours with a formal
                FOB/CIF quotation, sample dispatch schedule (3–5 business days), and 10–15 day container lead time.
              </p>
            </section>
          </div>

          <div style={{ marginBottom: '48px' }}>
            <h2 className="text-light" style={{ fontSize: '1.4rem', marginBottom: '18px' }}>
              Frequently Asked Questions — {product.name}
            </h2>
            <div style={{ display: 'grid', gap: '14px' }}>
              {product.faqs.map((faq, idx) => (
                <div key={idx} style={{ background: 'var(--c-dark-grey)', padding: '20px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3 style={{ color: 'var(--c-mango)', fontSize: '1.02rem', fontWeight: 600, marginBottom: '6px' }}>{faq.q}</h3>
                  <p className="text-light-dim" style={{ lineHeight: 1.65, margin: 0 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {product.relatedLinks?.map((l) => (
              <Link key={l.href} href={l.href} className="btn btn-outline">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
