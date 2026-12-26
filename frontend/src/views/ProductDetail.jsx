"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import SEO from '../components/SEO';
import gsap from 'gsap';
import { productsData, getProductBySlug } from '../data/products';
import { CATEGORY_META } from '../data/categories';
import { API_BASE } from '../config';

const TAB_SPECS = {
  aseptic: {
    processing: 'Aseptic Sterilization & Cold-Fill',
    packaging: '215 kg / 220 kg Aseptic Bag-in-Drum (Food-Grade Steel/HDPE)',
    storage: 'Ambient (Cool, Dry Place — 15°C to 25°C)',
    moq: '1 × 20ft FCL (~17.2 – 18.4 MT / 80 Drums)',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    applications: 'Fruit juices, nectars, ready-to-drink (RTD) beverages, dairy & yogurts, ice cream, baby food, jams, bakery fillings, and culinary sauces.',
  },
  concentrates: {
    processing: 'Vacuum Evaporation & Aseptic Sterilization',
    packaging: '215 kg / 220 kg Aseptic Bag-in-Drum (80 Drums per 20ft FCL)',
    storage: 'Ambient or Chilled (4°C – 15°C for Extended Colour Retention)',
    moq: '1 × 20ft FCL (~17.2 – 18.4 MT)',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    applications: 'Industrial beverage blending, reconstituted juices, fruit nectars, carbonated fruit drinks, confectionery, and flavoured syrups.',
  },
  'iqf-fruits': {
    processing: 'Individually Quick Frozen (IQF) at -35°C to -40°C',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Corrugated Cartons',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    applications: 'Smoothie blends, gelato & ice cream inclusions, bakery & patisserie, fruit compotes, HoReCa foodservice, and retail frozen packs.',
  },
  'iqf-frozen': {
    processing: 'Blanched / Par-Fried & Blast Frozen (IQF)',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Export Cartons',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    applications: 'QSR chains, hotels & restaurants (HoReCa), ready-to-eat meals, commercial sauces, curries, and industrial food manufacturing.',
  },
  vegetables: {
    processing: 'Washed, Blanched & Individually Quick Frozen (IQF)',
    packaging: '10 kg / 20 kg Food-Grade Poly-Lined Export Cartons',
    storage: 'Deep Frozen (-18°C or Below Cold Chain)',
    moq: '1 × 20ft Reefer FCL (~10 – 12 MT) or Mixed Container',
    incoterms: 'FOB (Nhava Sheva / Mundra), CIF, CFR',
    applications: 'Ready meals, soups & stews, institutional catering, HoReCa kitchens, and private-label frozen vegetable retail.',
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
  const categoryMeta = CATEGORY_META[tabKey];
  const relatedProducts = productsData
    .filter((p) => p.tab === tabKey && p.slug !== product.slug)
    .slice(0, 4);

  const productUrl = `https://www.aivaenterprises.com/products/${product.slug || slug}`;
  const imageUrl = getImageUrl(product.image_url || product.image);
  const fullImageUrl = imageUrl.startsWith('http') ? imageUrl : `https://www.aivaenterprises.com${imageUrl}`;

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
    "offers": {
      "@type": "Offer",
      "url": productUrl,
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "businessFunction": "http://purl.org/goodrelations/v1#Sell",
      "eligibleQuantity": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitText": "20ft FCL / Bulk Export Order"
      },
      "seller": {
        "@type": "Organization",
        "name": "AIVA Enterprises",
        "url": "https://www.aivaenterprises.com"
      }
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

  return (
    <>
      <SEO jsonLd={[productJsonLd, breadcrumbJsonLd]} />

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
              <p style={{ color: 'var(--c-mango)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '24px' }}>
                {categoryMeta?.title || product.category} · Bulk Export Supply
              </p>
              <p className="section-desc text-light-dim" style={{ marginBottom: '32px' }}>
                {product.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                {product.shelfLife && (
                  <div style={{ background: 'var(--c-dark-grey)', padding: '18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Shelf Life</p>
                    <p style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>{product.shelfLife}</p>
                  </div>
                )}
                {product.brix && product.brix !== 'TODO_SPEC' && (
                  <div style={{ background: 'var(--c-dark-grey)', padding: '18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Brix / Grade</p>
                    <p style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 500 }}>{product.brix}</p>
                  </div>
                )}
                <div style={{ background: 'var(--c-dark-grey)', padding: '18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>MOQ</p>
                  <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500 }}>{specs.moq}</p>
                </div>
                <div style={{ background: 'var(--c-dark-grey)', padding: '18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ color: '#888', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '5px' }}>Incoterms</p>
                  <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500 }}>{specs.incoterms}</p>
                </div>
              </div>

              <div className="pd-animate">
                <Link href={`/products/${tabKey}`} className="btn btn-outline" style={{ marginRight: '15px' }}>
                  Back to {categoryMeta?.label || 'Grid'}
                </Link>
                <Link href="/contact" className="btn btn-primary">
                  Request Quote
                </Link>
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
                  AIVA Enterprises supplies export-grade {displayName} directly from audited Indian processing facilities
                  in Navi Mumbai and key agricultural belts. Every batch undergoes strict physicochemical, microbiological,
                  and sensory quality checks prior to dispatch.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px', color: 'rgba(255,255,255,0.78)', fontSize: '0.95rem' }}>
                  <li><strong>Processing:</strong> {specs.processing}</li>
                  <li><strong>Packaging:</strong> {specs.packaging}</li>
                  <li><strong>Storage Condition:</strong> {specs.storage}</li>
                  <li><strong>Minimum Order Quantity (MOQ):</strong> {specs.moq}</li>
                  <li><strong>Trade Terms (Incoterms):</strong> {specs.incoterms}</li>
                </ul>
              </div>

              <div>
                <h2 className="text-light" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                  Applications &amp; Global Compliance
                </h2>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '16px' }}>
                  <strong>Key Applications:</strong> {specs.applications}
                </p>
                <p className="text-light-dim" style={{ lineHeight: 1.7, marginBottom: '16px' }}>
                  Our export operations comply with international food safety standards, offering full batch traceability,
                  Certificate of Analysis (COA), Phytosanitary certificates, and customs documentation for shipments across
                  North America, Europe, the Middle East, and Asia-Pacific.
                </p>
                <p className="text-light-dim" style={{ lineHeight: 1.7 }}>
                  <strong>Certifications:</strong> {CERTIFICATIONS.join(' · ')}
                </p>
              </div>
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
