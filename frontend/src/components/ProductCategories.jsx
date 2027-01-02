import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import useTilt from '../hooks/useTilt';

gsap.registerPlugin(ScrollTrigger);

function CategoryCard({ hueClass, color, image, alt, title, desc, to }) {
  const { ref, handlers } = useTilt();
  return (
    <div className="tilt-perspective">
      <div
        className={`product-card ${hueClass}`}
        data-color={color}
        ref={ref}
        {...handlers}
      >
        <div className="card-bg"></div>
        <div className="product-image-wrap" data-tilt-layer>
          <img loading="lazy" decoding="async" src={image} alt={alt} />
        </div>
        <div className="product-info">
          <h3>{title}</h3>
          <p>{desc}</p>
          <Link href={to} className="btn-link">
            Explore Category
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductCategories() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Interactive Cards (hover glow — theme-neutral)
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        const color = card.getAttribute('data-color');
        gsap.to(card.querySelector('.card-bg'), {
          opacity: 1,
          background: `radial-gradient(circle at top right, ${color}33, transparent 70%)`,
          duration: 0.4,
        });
        gsap.to(card.querySelector('.product-image-wrap img'), {
          scale: 1.05,
          duration: 0.6,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.card-bg'), {
          opacity: 0,
          duration: 0.4,
        });
        gsap.to(card.querySelector('.product-image-wrap img'), {
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
    });

    // Staggered Entry
    gsap.fromTo(
      '.product-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.product-grid',
          start: 'top 80%',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section className="products section-padding dark-section" id="products" ref={sectionRef}>
      <div className="container">
        <div className="section-header text-center">
          <h4 className="section-subtitle"></h4>
          <h2 className="section-title text-light">Product Categories</h2>
          <p className="section-desc text-light-dim">
            Explore our diverse range of high quality fruits & vegetable  processing solutions.
          </p>
          <div style={{ marginTop: '24px' }}>
            <a
              href="/assets/images/AIVA_Enterprises_Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              download="AIVA_Enterprises_Brochure.pdf"
            >
              <i className="ph ph-download-simple" style={{ marginRight: '8px' }}></i> Download Brochure
            </a>
          </div>
        </div>

        <div
          className="product-grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            maxWidth: '1200px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          <CategoryCard
            hueClass="card-mango"
            color="#ffb800"
            image="/assets/images/pulp/tomatopast.webp"
            alt="Aseptic pulp/paste"
            title="Aseptic pulp/paste"
            desc="High quality fruit pulp, puree, and paste."
            to="/products/aseptic"
          />
          <CategoryCard
            hueClass="card-strawberry"
            color="#ff9999"
            image="/assets/images/products/iqf_fruits/strawberry.webp?v=2"
            alt="IQF Products"
            title="IQF"
            desc="Individually Quick Frozen fruits & vegetables."
            to="/products/iqf-fruits"
          />
          <CategoryCard
            hueClass="card-mint"
            color="#99ccff"
            image="/assets/images/products/iqf_frozen/mint.webp"
            alt="Frozen"
            title="Frozen"
            desc="Premium frozen products ."
            to="/products/iqf-frozen"
          />
        </div>

        <div style={{ maxWidth: '1100px', margin: '48px auto 0', textAlign: 'center' }}>
          <p style={{ color: 'var(--c-mango)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '16px' }}>
            Featured Bulk Export Products
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            {[
              { slug: 'alphonso-mango-pulp', label: 'Alphonso Mango Pulp' },
              { slug: 'kesar-mango-pulp', label: 'Kesar Mango Pulp' },
              { slug: 'totapuri-mango-dices', label: 'Totapuri Mango Dices' },
              { slug: 'tomato-paste', label: 'Aseptic Tomato Paste' },
              { slug: 'banana-concentrate', label: 'Banana Concentrate' },
              { slug: 'papaya-pulp', label: 'Papaya Pulp' },
              { slug: 'pink-white-guava-pulp', label: 'Pink/White Guava Pulp' },
              { slug: 'white-guava-concentrate', label: 'White Guava Concentrate' },
              { slug: 'strawberry', label: 'IQF Strawberry' },
              { slug: 'onion', label: 'Dehydrated & IQF Onion' },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="btn btn-outline"
                style={{ fontSize: '0.82rem', padding: '8px 14px' }}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/ginger-garlic-paste" className="btn btn-outline" style={{ fontSize: '0.82rem', padding: '8px 14px' }}>
              Ginger Garlic Paste
            </Link>
            <Link href="/jamun-pulp" className="btn btn-outline" style={{ fontSize: '0.82rem', padding: '8px 14px' }}>
              Jamun Pulp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductCategories;
