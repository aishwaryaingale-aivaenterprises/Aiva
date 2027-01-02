import StandaloneProductPage from '@/components/StandaloneProductPage';

export const metadata = {
  title: 'Ginger Garlic Paste | AIVA Enterprises',
  description: 'Bulk Aseptic & Retort Ginger Garlic Paste exported from India in bulk drums & pouches for sauce makers, QSR chains & food processors.',
  alternates: { canonical: '/ginger-garlic-paste' },
};

export default function GingerGarlicPastePage() {
  return (
    <StandaloneProductPage
      product={{
        slug: 'ginger-garlic-paste',
        name: 'Ginger Garlic Paste',
        category: 'Aseptic Culinary Pastes',
        description: 'Industrial-grade Indian Ginger Garlic Paste standardized for authentic pungency, smooth culinary texture, and bulk export in aseptic drums or foodservice packs.',
        grade: 'Standard 50:50 or Custom Ratio | pH < 4.2',
        packaging: '215 kg Aseptic Drum / Bulk Foodservice Pouches',
        moq: '1 × 20ft FCL',
        shelfLife: '12 – 24 Months (Ambient)',
        whoItIsFor: 'Built for ready-meal factories, curry & marinade manufacturers, QSR central kitchens, and ethnic food brands seeking consistent ginger-garlic aroma without fresh-peeling labor.',
        specsDetail: 'Processed from washed, peeled Indian ginger and garlic cloves in 50:50 or custom buyer ratios, refined to smooth paste consistency, and thermally stabilized for ambient export with batch microbiological & COA clearance.',
        faqs: [
          { q: 'Can you customize the ginger-to-garlic ratio and salt/acid profile?', a: 'Yes, AIVA Enterprises supplies standard 50:50 blends as well as custom buyer specifications for industrial sauce and ready-meal lines.' },
          { q: 'What export documentation is provided?', a: 'Every shipment includes batch COA, Phytosanitary Certificate, Certificate of Origin, FSSAI, APEDA, and Halal/Kosher compliance as required.' },
        ],
        relatedLinks: [
          { href: '/products/aseptic', label: 'All Aseptic Pulps & Pastes' },
          { href: '/products/tomato-paste', label: 'Aseptic Tomato Paste' },
          { href: '/products/onion', label: 'Dehydrated & IQF Onion' },
        ],
      }}
    />
  );
}
