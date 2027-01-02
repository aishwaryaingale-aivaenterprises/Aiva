"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import {  usePathname  } from 'next/navigation';
import SEO from '../components/SEO';
import ProductHero from '../components/ProductHero';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIES, CATEGORY_META } from '../data/categories';
import { productsData } from '../data/products';

import BulkInquiry from '../components/BulkInquiry';

const GENERAL_PRODUCTS_FAQS = [
  {
    q: 'How does AIVA Enterprises handle bulk B2B export orders?',
    a: 'All products are supplied on a quote-only B2B basis tailored to your destination port, packaging format, and volume. Standard shipments start at 1 × 20ft FCL (or mixed reefer containers for IQF lines) under FOB Nhava Sheva/Mundra, CIF, or CFR Incoterms.',
  },
  {
    q: 'What processing methods and shelf life do your products offer?',
    a: 'We supply both thermally sterilized Aseptic Fruit Pulps & Concentrates (24-month ambient shelf life in 215–220 kg bag-in-drum packaging) and Individually Quick Frozen (IQF) Fruits, Vegetables, Fries & Herbs (24-month frozen shelf life at -18°C in 10–20 kg cartons).',
  },
  {
    q: 'Which international food safety certifications do your facilities hold?',
    a: 'Our processing and export supply chain aligns with FSSAI, APEDA, BRCGS, FSSC 22000, ISO 22000, ISO 14001, GLOBALG.A.P., Halal, Kosher, and SGF standards, with full batch-level Certificate of Analysis (COA) documentation.',
  },
];

function Products({ categorySlug }) {
  const location = usePathname();
  const category = categorySlug ? CATEGORY_META[categorySlug] : null;

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": category ? category.title : "AIVA Products",
    "itemListElement": (category
      ? productsData.filter((p) => p.tab === categorySlug)
      : productsData.slice(0, 10)
    ).map((p, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": p.name,
        "description": p.description,
        "image": `https://www.aivaenterprises.com${p.image}`,
        "brand": { "@type": "Brand", "name": "AIVA Enterprises" },
      },
    })),
  };

  const activeFaqs = category?.faqs?.length ? category.faqs : GENERAL_PRODUCTS_FAQS;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": activeFaqs.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  const schemas = [itemListSchema, faqSchema];

  useEffect(() => {
    // If there's a hash in the URL, try to scroll to it
    if (typeof window !== 'undefined' && window.location.hash) {
      setTimeout(() => {
        const id = window.location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500); // Wait for products to load
    } else if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <SEO jsonLd={schemas} />
      <ProductHero />
      {category ? (
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px 20px', textAlign: 'center' }}>
          <p className="text-light-dim">{category.intro}</p>
        </div>
      ) : (
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto', padding: '0 20px 28px', textAlign: 'center' }}>
          <p className="text-light-dim" style={{ lineHeight: 1.75, marginBottom: '20px' }}>
            AIVA Enterprises is a dedicated B2B bulk food exporter based in Navi Mumbai, India, supplying industrial
            beverage bottlers, dairy &amp; ice cream processors, foodservice chains, and global importers across
            North America, Europe, the Middle East, and Asia-Pacific. With a 70 MT/day processing capacity, we deliver
            standardized aseptic fruit pulps, high-Brix concentrates, and Individually Quick Frozen (IQF) fruits,
            vegetables, fries, and herbs on a custom quote basis.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            {CATEGORIES.map((slug) => (
              <Link key={slug} href={`/products/${slug}`} className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
                {CATEGORY_META[slug].title}
              </Link>
            ))}
          </div>
        </div>
      )}
      <ProductGrid categorySlug={categorySlug} />

      {category && (
        <section className="section-padding dark-section" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
          <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <div style={{ background: 'var(--c-dark-grey)', padding: '28px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px' }}>
              <h2 className="text-light" style={{ fontSize: '1.35rem', marginBottom: '16px' }}>
                {category.title} — Bulk Export Specification Overview
              </h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                {productsData.filter((p) => p.tab === categorySlug).map((p) => (
                  <div
                    key={p.slug}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      paddingBottom: '10px',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <Link href={`/products/${p.slug}`} style={{ color: 'var(--c-mango)', fontWeight: 600, textDecoration: 'none' }}>
                      {p.name}
                    </Link>
                    <span style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem' }}>
                      {p.brix && p.brix !== 'TODO_SPEC' ? `${p.brix} · ` : ''}{p.shelfLife} Shelf Life · Quote-Only FCL
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
                <Link href="/crop-reports" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
                  Seasonal Crop Reports
                </Link>
                <Link href="/guides" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
                  Technical Export Guides
                </Link>
                <Link href="/why-aiva" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
                  Why Choose AIVA
                </Link>
                {categorySlug === 'aseptic' && (
                  <Link href="/ginger-garlic-paste" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
                    Ginger Garlic Paste
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {!category && (
        <section className="section-padding dark-section" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
          <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              <div style={{ background: 'var(--c-dark-grey)', padding: '24px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="text-light" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Aseptic &amp; Concentrate Processing</h2>
                <p className="text-light-dim" style={{ lineHeight: 1.65, margin: 0 }}>
                  Our Alphonso, Totapuri, and Kesar Mango pulps, Guava, Papaya, Banana pulps, Tomato Paste, and high-Brix
                  concentrates are thermally sterilized and packed into 215–220 kg aseptic bag-in-drum containers for a
                  24-month ambient shelf life without preservatives.
                </p>
              </div>
              <div style={{ background: 'var(--c-dark-grey)', padding: '24px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="text-light" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>IQF Cold-Chain &amp; Export Standards</h2>
                <p className="text-light-dim" style={{ lineHeight: 1.65, margin: 0 }}>
                  Our IQF fruits, vegetables, par-fried French Fries, and culinary herbs are blast-frozen at -35°C to -40°C
                  and shipped in -18°C reefer containers under FOB, CIF, and CFR terms, backed by FSSAI, APEDA, BRCGS,
                  FSSC 22000, Halal, and Kosher compliance.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeFaqs.length > 0 && (
        <section className="section-padding dark-section" style={{ paddingTop: '20px', paddingBottom: '60px' }}>
          <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 className="text-light" style={{ fontSize: '1.75rem', marginBottom: '24px', textAlign: 'center' }}>
              {category ? `Frequently Asked Questions about ${category.title}` : 'Bulk Export & Sourcing FAQs'}
            </h2>
            <div style={{ display: 'grid', gap: '16px' }}>
              {activeFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--c-dark-grey)',
                    padding: '22px 24px',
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
        </section>
      )}

      <BulkInquiry />
    </>
  );
}

export default Products;
