"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import SEO from '../components/SEO';
import gsap from 'gsap';
import { productsData, getProductBySlug } from '../data/products';
import { CATEGORY_META } from '../data/categories';
import { cropReportsData } from '../data/cropReports';
import { productDetailsBySlug } from '../data/productDetails';
import { API_BASE } from '../config';

const TAB_SPECS = {
  aseptic: {
    processing: 'Aseptic Thermal Sterilization & Cold-Fill',
    packaging: '215 kg / 220 kg Aseptic Bag-in-Drum (Food-Grade Steel/HDPE)',
    containerLoad: '80 Drums per 20ft FCL (~17.2 – 18.4 MT net weight)',
    storage: 'Ambient (Cool, Dry Place — 15°C to 25°C)',
    moq: '1 × 20ft FCL (~17.2 – 18.4 MT / 80 Drums)',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    leadTime: 'Samples in 3–5 business days; FCL dispatch in 10–15 days',
    applications: 'Ready-to-drink (RTD) juices, fruit nectars, dairy & yogurts, ice cream, baby food, jams, bakery fillings, and culinary sauces.',
    qualityParams: 'Standardized Brix, titratable acidity, pH, viscosity (Bostwick), colour consistency, and commercial sterility tested per batch.',
  },
  concentrates: {
    processing: 'Vacuum Evaporation & Aseptic Sterilization',
    packaging: '215 kg / 220 kg Aseptic Bag-in-Drum (80 Drums per 20ft FCL)',
    containerLoad: '80 Drums per 20ft FCL (~17.2 – 18.4 MT net weight)',
    storage: 'Ambient or Chilled (4°C – 15°C for Extended Colour Retention)',
    moq: '1 × 20ft FCL (~17.2 – 18.4 MT)',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    leadTime: 'Samples in 3–5 business days; FCL dispatch in 10–15 days',
    applications: 'Industrial beverage blending, reconstituted juices, fruit nectars, carbonated fruit drinks, confectionery, and flavoured syrups.',
    qualityParams: 'High-Brix concentration verified by refractometer, balanced pH/acidity, zero added sugar or preservatives, and full microbial clearance.',
  },
  'iqf-fruits': {
    processing: 'Individually Quick Frozen (IQF) at -35°C to -40°C',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Corrugated Cartons',
    containerLoad: '10 – 12 MT per 20ft Reefer FCL; 22 – 24 MT per 40ft High-Cube Reefer',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    leadTime: 'Samples in 3–5 business days; Reefer FCL dispatch in 10–15 days',
    applications: 'Smoothie blends, gelato & ice cream inclusions, bakery & patisserie, fruit compotes, HoReCa foodservice, and retail frozen packs.',
    qualityParams: 'Uniform dice/cut calibration, free-flowing non-clumping freeze, metal-detector screening, and strict microbiological compliance.',
  },
  'iqf-frozen': {
    processing: 'Blanched / Par-Fried & Blast Frozen (IQF)',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Export Cartons',
    containerLoad: '10 – 12 MT per 20ft Reefer FCL; 22 – 24 MT per 40ft High-Cube Reefer',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    leadTime: 'Samples in 3–5 business days; Reefer FCL dispatch in 10–15 days',
    applications: 'QSR chains, hotels & restaurants (HoReCa), ready-to-eat meals, commercial sauces, curries, and industrial food manufacturing.',
    qualityParams: 'Consistent cut size, low moisture/oil variance, sensory aroma retention, metal-detector verified, and -18°C cold-chain logging.',
  },
  vegetables: {
    processing: 'Washed, Blanched & Individually Quick Frozen (IQF)',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Export Cartons',
    containerLoad: '10 – 12 MT per 20ft Reefer FCL; 22 – 24 MT per 40ft High-Cube Reefer',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    leadTime: 'Samples in 3–5 business days; Reefer FCL dispatch in 10–15 days',
    applications: 'Ready meals, soups & stews, institutional catering, HoReCa kitchens, and private-label frozen vegetable retail.',
    qualityParams: 'Peroxidase-negative blanching, natural green/bright colour retention, zero foreign matter, and full pesticide residue compliance.',
  },
};

const CERTIFICATIONS = [
  'FSSAI', 'APEDA', 'BRCGS', 'FSSC 22000', 'ISO 22000',
  'ISO 14001', 'GLOBALG.A.P.', 'Halal', 'Kosher', 'SGF',
];

function ProductDetail() {
  const params = useParams();
  const slug = params?.slug;

  const staticProduct = getProductBySlug(slug);
  const [product, setProduct] = useState(staticProduct);
  const [loading, setLoading] = useState(!staticProduct);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!staticProduct && slug) {
      const fetchProduct = async () => {
        try {
          const res = await fetch(`${API_BASE}/products/${slug}`);
          const data = await res.json();
          if (data.success) {
            const backendData = data.data;
            const staticByName = getProductBySlug(backendData.slug || slug);
            if (staticByName && staticByName.image) {
              backendData.image = staticByName.image;
            }
            setProduct(backendData);
          }
        } catch (error) {
          console.error('Failed to load product details:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }

    window.scrollTo(0, 0);
  }, [slug, staticProduct]);

  useEffect(() => {
    if (product && typeof window !== 'undefined') {
      gsap.fromTo(
        '.pd-animate',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      );
    }
  }, [product]);

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--c-dark)', color: 'var(--c-mango)' }}>
        Loading Product...
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--c-dark)', color: 'var(--c-white)', flexDirection: 'column' }}>
        <h2>Product not found</h2>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Products</Link>
      </div>
    );
  }

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('./')) return '/' + url.substring(2);
    return url;
  };

  const displayName = product.name ? product.name.replace(/^IQF\s+/i, '') : '';
  const tabKey = product.tab || 'aseptic';
  const specs = TAB_SPECS[tabKey] || TAB_SPECS.aseptic;
  const customDetail = productDetailsBySlug[product.slug] || null;
  const categoryMeta = CATEGORY_META[tabKey];
  const relatedProducts = productsData
    .filter((p) => p.tab === tabKey && p.slug !== product.slug)
    .slice(0, 4);
  const matchingCropReport = cropReportsData.find((r) =>
    r.relatedProductSlugs.includes(product.slug)
  );

  const productUrl = `https://www.aivaenterprises.com/products/${product.slug || slug}`;
  const imageUrl = getImageUrl(product.image_url || product.image);
  const fullImageUrl = imageUrl.startsWith('http') ? imageUrl : `https://www.aivaenterprises.com${imageUrl}`;

  const productFaqs = [
    ...(customDetail?.buyerQuestion ? [{ q: customDetail.buyerQuestion, a: customDetail.buyerAnswer }] : []),
    {
      q: `What are the origin and sensory specifications for ${displayName}?`,
      a: customDetail
        ? `Sourced from ${customDetail.origin}. Profile: ${customDetail.sensory} Ideal for ${customDetail.uses}`
        : `${displayName} is processed in audited Indian facilities with standardized grade, ${product.shelfLife || '24 Months'} shelf life, and batch-level COA.`,
    },
    {
      q: `How do I request a bulk quote or sample for ${displayName}?`,
      a: `Orders are quote-only by container volume and destination port. Contact our Navi Mumbai desk via phone (+91-88281-77533), WhatsApp, or the inquiry form. Samples ship in 3–5 business days; FCL loads (${specs.moq}) ship in 10–15 days under ${specs.incoterms}.`,
    },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": displayName,
    "description": product.description,
    "category": categoryMeta?.title || product.category,
    "image": fullImageUrl,
    "url": productUrl,
    "brand": {
      "@type": "Brand",
      "name": "AIVA Enterprises"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "AIVA Enterprises",
      "url": "https://www.aivaenterprises.com"
    },
    "additionalProperty": [
      { "@type": "PropertyValue", "name": "Shelf Life", "value": product.shelfLife || "24 Months" },
      ...(product.brix && product.brix !== 'TODO_SPEC' ? [{ "@type": "PropertyValue", "name": "Brix / Grade", "value": product.brix }] : []),
      { "@type": "PropertyValue", "name": "Packaging", "value": specs.packaging },
      { "@type": "PropertyValue", "name": "MOQ", "value": specs.moq },
      { "@type": "PropertyValue", "name": "Incoterms", "value": specs.incoterms },
      { "@type": "PropertyValue", "name": "Certifications", "value": CERTIFICATIONS.join(', ') },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivaenterprises.com/" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.aivaenterprises.com/products" },
      { "@type": "ListItem", "position": 3, "name": categoryMeta?.title || product.category, "item": `https://www.aivaenterprises.com/products/${tabKey}` },
      { "@type": "ListItem", "position": 4, "name": displayName, "item": productUrl },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": productFaqs.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  };

  return (
    <>
      <SEO jsonLd={[productJsonLd, breadcrumbJsonLd, faqJsonLd]} />

      <section className="section-padding dark-section" style={{ paddingTop: '150px', minHeight: '100vh' }}>
        <div className="container">
          <div className="split-layout">
            <div className="split-left">
              <div className="p-img-box pd-animate" style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', height: '500px', backgroundColor: '#000' }}>
                <img loading="lazy" decoding="async"
                  src={imageUrl}
                  alt={`${displayName} - ${product.category} bulk export`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                />
              </div>
            </div>
            <div className="split-right pd-animate">
              <h1 className="section-title text-light" style={{ fontSize: '3rem', marginBottom: '10px' }}>{displayName}</h1>
              <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '18px' }}>
                {categoryMeta?.title || product.category} · Bulk Export Supply (Quote-Only)
              </p>
              <p className="section-desc text-light-dim" style={{ marginBottom: '20px' }}>
                {product.description}
              </p>
              {customDetail && (
                <div style={{ background: 'rgba(244, 163, 0, 0.08)', border: '1px solid rgba(244, 163, 0, 0.22)', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
                  <p style={{ color: 'var(--c-mango)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                    {customDetail.buyerQuestion}
                  </p>
                  <p className="text-light-dim" style={{ lineHeight: 1.6, fontSize: '0.92rem', margin: 0 }}>
                    {customDetail.buyerAnswer}
                  </p>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                {product.shelfLife && (
                  <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Shelf Life</p>
                    <p style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 500 }}>{product.shelfLife}</p>
                  </div>
                )}
                {product.brix && product.brix !== 'TODO_SPEC' && (
                  <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Brix / Grade</p>
                    <p style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 500 }}>{product.brix}</p>
                  </div>
                )}
                <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>MOQ</p>
                  <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500 }}>{specs.moq}</p>
                </div>
                <div style={{ background: 'var(--c-dark-grey)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Lead Time</p>
                  <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 500 }}>{specs.leadTime}</p>
                </div>
              </div>

              <div className="pd-animate" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link href="/contact" className="btn btn-primary">
                  Request Bulk Quote
                </Link>
                <a
                  href="https://wa.me/918828177533"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Export Desk
                </a>
                <a href="tel:+918828177533" className="btn btn-outline">
                  Call +91-88281-77533
                </a>
                <Link href={`/products/${tabKey}`} className="btn btn-outline">
                  Back to {categoryMeta?.label || 'Grid'}
                </Link>
                {matchingCropReport && (
                  <Link href={`/crop-reports/${matchingCropReport.slug}`} className="btn btn-outline">
                    View Crop Report
                  </Link>
                )}
                {customDetail?.extraLinks?.map((el) => (
                  <Link key={el.href} href={el.href} className="btn btn-outline">
                    {el.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Export Specifications & B2B Details */}
          <div style={{ marginTop: '72px', paddingTop: '48px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
              <div>
                <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                  Technical &amp; Export Specifications
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '16px' }}>
                  {customDetail ? (
                    <>
                      <strong>Sourcing Origin:</strong> {customDetail.origin}.<br />
                      <strong>Sensory &amp; Lab Profile:</strong> {customDetail.sensory}
                    </>
                  ) : (
                    `AIVA Enterprises supplies export-grade ${displayName} from audited Indian processing facilities with strict batch quality checks.`
                  )}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px', color: 'rgba(255,255,255,0.78)', fontSize: '0.95rem' }}>
                  <li><strong>Processing Method:</strong> {specs.processing}</li>
                  <li><strong>Packaging Format:</strong> {specs.packaging}</li>
                  <li><strong>Container Load Capacity:</strong> {specs.containerLoad}</li>
                  <li><strong>Storage Condition:</strong> {specs.storage}</li>
                  <li><strong>Minimum Order Quantity (MOQ):</strong> {specs.moq}</li>
                  <li><strong>Trade Terms (Incoterms):</strong> {specs.incoterms}</li>
                  <li><strong>Dispatch &amp; Sample Lead Time:</strong> {specs.leadTime}</li>
                </ul>
              </div>

              <div>
                <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                  Applications, Quality &amp; Ordering Process
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '14px' }}>
                  <strong>{displayName} Industrial Uses:</strong> {customDetail?.uses || specs.applications}
                </p>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '14px' }}>
                  <strong>Quality Parameters:</strong> {specs.qualityParams}
                </p>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '14px' }}>
                  <strong>Quote &amp; Dispatch:</strong> Contact our{' '}
                  <Link href="/contact" style={{ color: 'var(--c-mango)' }}>export desk</Link> or{' '}
                  <a href="mailto:enquire@aivaenterprises.com" style={{ color: 'var(--c-mango)' }}>enquire@aivaenterprises.com</a>{' '}
                  with your destination port and volume. Batch COA, Phytosanitary, and Halal/Kosher export papers are provided.
                </p>
                <p className="text-light-dim" style={{ lineHeight: 1.7 }}>
                  <strong>Certifications:</strong> {CERTIFICATIONS.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Product FAQs */}
          <div style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>
              Frequently Asked Questions — {displayName}
            </h2>
            <div style={{ display: 'grid', gap: '16px' }}>
              {productFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--c-dark-grey)',
                    padding: '20px 24px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <h3 style={{ color: 'var(--c-mango)', fontSize: '1.05rem', fontWeight: 600, marginBottom: '8px' }}>
                    {faq.q}
                  </h3>
                  <p className="text-light-dim" style={{ lineHeight: 1.65, margin: 0 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products for Internal Linking */}
          {relatedProducts.length > 0 && (
            <div style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>
                More {categoryMeta?.title || product.category} Products
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                {relatedProducts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/products/${rel.slug}`}
                    style={{
                      display: 'block',
                      background: 'var(--c-dark-grey)',
                      padding: '20px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      textDecoration: 'none',
                    }}
                  >
                    <p style={{ color: 'var(--c-mango)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '6px' }}>
                      {rel.category}
                    </p>
                    <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>
                      {rel.name}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      {rel.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProductDetail;
