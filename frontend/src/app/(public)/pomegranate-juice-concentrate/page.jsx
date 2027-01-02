import StandaloneProductPage from '@/components/StandaloneProductPage';

export const metadata = {
  title: 'Pomegranate Juice Concentrate | AIVA Enterprises',
  description: 'Bulk Indian Pomegranate Juice Concentrate (65° Brix) exported in 215–265 kg aseptic drums for beverage, functional drink & nutraceutical manufacturers.',
  alternates: { canonical: '/pomegranate-juice-concentrate' },
};

export default function PomegranateJuiceConcentratePage() {
  return (
    <StandaloneProductPage
      product={{
        slug: 'pomegranate-juice-concentrate',
        name: 'Pomegranate Juice Concentrate',
        category: 'Fruit Concentrates',
        description: 'Export-grade Indian Pomegranate Juice Concentrate (65° Brix) vacuum-evaporated from ruby-red Bhagwa pomegranates for beverage, nutraceutical, and functional drink manufacturers.',
        grade: '65° Brix (Clarified / Cloudy)',
        packaging: '215 kg – 265 kg Aseptic Bag-in-Drum',
        moq: '1 × 20ft FCL (80 Drums)',
        shelfLife: '24 Months (Chilled / Ambient)',
        whoItIsFor: 'Formulated for RTD juice brands, antioxidant functional beverages, gummies, wine/kombucha fermentation, and dairy flavour houses seeking deep ruby colour and polyphenol richness without artificial dyes.',
        specsDetail: 'Produced from sorted Indian Bhagwa pomegranates via gentle vacuum evaporation to 65° ± 1° Brix, pH 2.9–3.6, zero added sugar or preservatives. Packed in food-grade aseptic bag-in-drum containers (80 drums per 20ft FCL) with batch COA.',
        faqs: [
          { q: 'What Brix and packaging do you supply for Pomegranate Juice Concentrate?', a: 'We supply 65° Brix Pomegranate Juice Concentrate in 215–265 kg aseptic bag-in-drum units (80 drums per 20ft FCL) with a 24-month shelf life.' },
          { q: 'How do I request a sample or bulk FOB/CIF quote?', a: 'Contact our Navi Mumbai export desk via enquire@aivaenterprises.com or WhatsApp (+91-88281-77533); samples ship in 3–5 business days and quotes are issued within 24 hours.' },
        ],
        relatedLinks: [
          { href: '/products/concentrates', label: 'All Fruit Concentrates' },
          { href: '/products/banana-concentrate', label: 'Banana Concentrate' },
          { href: '/guides/fruit-concentrates-beverage-formulation', label: 'Concentrates Formulation Guide' },
        ],
      }}
    />
  );
}
