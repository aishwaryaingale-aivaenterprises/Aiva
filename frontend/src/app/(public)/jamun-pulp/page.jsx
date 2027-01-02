import StandaloneProductPage from '@/components/StandaloneProductPage';

export const metadata = {
  title: 'Jamun Pulp | AIVA Enterprises',
  description: 'Bulk Indian Jamun Pulp (Java Plum Puree) exported frozen & aseptic for functional beverages, nutraceuticals, ice creams & sorbets.',
  alternates: { canonical: '/jamun-pulp' },
};

export default function JamunPulpPage() {
  return (
    <StandaloneProductPage
      product={{
        slug: 'jamun-pulp',
        name: 'Jamun Pulp',
        category: 'Specialty Fruit Pulps',
        description: 'Authentic Indian Jamun (Java Plum) Pulp rich in natural anthocyanins, deep violet colour, and sweet-astringent flavour for beverages, ice creams, and wellness products.',
        grade: '10°–13° Brix | Natural Deep Violet',
        packaging: '215 kg Aseptic Drum / 20 kg Frozen Block Cartons',
        moq: '1 × 20ft FCL (or Mixed Reefer Container)',
        shelfLife: '24 Months',
        whoItIsFor: 'Ideal for functional beverage brands, Ayurvedic & wellness drink formulators, artisanal ice cream & kulfi makers, and specialty sorbet manufacturers.',
        specsDetail: 'Harvested from Indian Jamun orchards during peak summer-monsoon arrivals, deseeded cleanly without crushing bitter kernels, and packed aseptically or frozen at -18°C to preserve anthocyanin pigments and natural Brix.',
        faqs: [
          { q: 'Is Jamun Pulp available in both aseptic and frozen formats?', a: 'Yes, AIVA supplies Jamun Pulp in bulk 215 kg aseptic drums as well as -18°C frozen foodservice/industrial cartons depending on your production line.' },
          { q: 'How do I request a sample or bulk export quote?', a: 'Reach our Navi Mumbai export desk via enquire@aivaenterprises.com or WhatsApp (+91-88281-77533); samples ship in 3–5 business days.' },
        ],
        relatedLinks: [
          { href: '/products/aseptic', label: 'All Aseptic Pulps & Pastes' },
          { href: '/crop-reports/alphonso-kesar-mango-crop-report', label: 'Mango & Seasonal Crop Report' },
          { href: '/guides/alphonso-vs-totapuri-vs-kesar-mango-pulp', label: 'Mango Pulp Comparison Guide' },
        ],
      }}
    />
  );
}
