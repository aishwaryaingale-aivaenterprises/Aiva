import StandaloneProductPage from '@/components/StandaloneProductPage';

export const metadata = {
  title: 'Papaya Slice Dice | AIVA Enterprises',
  description: 'Individually Quick Frozen (IQF) Papaya Slice & Dice exported in 10 kg / 20 kg cartons at -18°C for smoothies, foodservice & dessert manufacturing.',
  alternates: { canonical: '/papaya-slice-dice' },
};

export default function PapayaSliceDicePage() {
  return (
    <StandaloneProductPage
      product={{
        slug: 'papaya-slice-dice',
        name: 'Papaya Slice Dice',
        category: 'IQF Fruits',
        description: 'Individually Quick Frozen (IQF) Red Papaya Slices and Dices processed from ripe Indian papayas at -35°C to -40°C for smoothies, fruit salads, and foodservice.',
        grade: '9°–11° Brix | 10×10 / 15×15 mm Dice & Slices',
        packaging: '10 kg / 20 kg Poly-Lined Export Cartons',
        moq: '1 × 20ft Reefer FCL (10–12 MT) or Mixed Load',
        shelfLife: '24 Months at -18°C',
        whoItIsFor: 'Designed for smoothie chains, tropical fruit salad packers, gelato & sorbet makers, bakery fillings, and HoReCa foodservice distributors needing free-flowing, zero-prep papaya pieces.',
        specsDetail: 'Sorted, peeled, deseeded, calibrated into uniform slices or 10×10 / 15×15 mm dices, and fluidized-bed IQF frozen at -35°C to -40°C. Packed in 10 kg and 20 kg food-grade cartons, metal-detector checked, and shipped at -18°C.',
        faqs: [
          { q: 'Can IQF Papaya Slice Dice be combined in mixed reefer containers?', a: 'Yes, AIVA Enterprises supports mixed 20ft and 40ft reefer containers combining IQF Papaya Slice Dice with IQF Banana Dices, Guava Dices, and Mango Dices.' },
          { q: 'What is the shelf life and lead time?', a: '24 months at -18°C or below. Samples dispatch in 3–5 business days and reefer FCL loads ship in 10–15 days from JNPT or Mundra.' },
        ],
        relatedLinks: [
          { href: '/products/iqf-fruits', label: 'All IQF Fruits' },
          { href: '/products/banana-dices', label: 'Banana Whole Slice Dice' },
          { href: '/products/guava-dices', label: 'IQF Guava Dices' },
        ],
      }}
    />
  );
}
