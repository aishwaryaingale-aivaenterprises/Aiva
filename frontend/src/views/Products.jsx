"use client";
import React, { useEffect } from 'react';
import {  usePathname  } from 'next/navigation';
import SEO from '../components/SEO';
import ProductHero from '../components/ProductHero';
import ProductGrid from '../components/ProductGrid';
import { CATEGORY_META } from '../data/categories';
import { productsData } from '../data/products';

import BulkInquiry from '../components/BulkInquiry';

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

  const faqSchema = category?.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": category.faqs.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a,
          },
        })),
      }
    : null;

  const schemas = faqSchema ? [itemListSchema, faqSchema] : [itemListSchema];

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
      {category && (
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px 20px', textAlign: 'center' }}>
          <p className="text-light-dim">{category.intro}</p>
        </div>
      )}
      <ProductGrid categorySlug={categorySlug} />

      {category?.faqs?.length > 0 && (
        <section className="section-padding dark-section" style={{ paddingTop: '20px', paddingBottom: '60px' }}>
          <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 className="text-light" style={{ fontSize: '1.75rem', marginBottom: '24px', textAlign: 'center' }}>
              Frequently Asked Questions about {category.title}
            </h2>
            <div style={{ display: 'grid', gap: '16px' }}>
              {category.faqs.map((faq, idx) => (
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
