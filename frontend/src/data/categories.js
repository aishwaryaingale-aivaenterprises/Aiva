export const CATEGORIES = ["aseptic", "concentrates", "iqf-fruits", "iqf-frozen", "vegetables"];

// Legacy alias kept in case anything external already links the old slug.
export const CATEGORY_ALIASES = { iqf: "iqf-fruits" };

export const CATEGORY_META = {
  aseptic: {
    label: 'Aseptic pulp/paste',
    title: 'Aseptic Fruit Pulp & Paste',
    description: "Explore AIVA's aseptic fruit pulp & paste range: Alphonso & Totapuri Mango, Guava, Papaya, Banana & Tomato Paste in bulk export packaging.",
    intro: "Our aseptic pulp and paste range is processed and packed under sterile conditions for a 24-month ambient shelf life, ideal for beverage, dairy, and food manufacturers sourcing in bulk. The range spans Alphonso, Totapuri, and Kesar Mango, Pink/White Guava, Papaya, Banana, and Tomato Paste.",
    faqs: [
      {
        q: 'What is aseptic fruit pulp?',
        a: 'Aseptic fruit pulp is natural fruit puree that is thermally sterilized and packed into sterile bag-in-drum containers so it stays preserved for up to 24 months without refrigeration or chemical preservatives.',
      },
      {
        q: 'How is aseptic fruit pulp used in food processing?',
        a: 'It is commonly used as a standardized base ingredient in ready-to-drink (RTD) juices, fruit nectars, dairy yogurts, ice creams, baby food, jams, bakery fillings, and culinary sauces.',
      },
      {
        q: 'What is the standard bulk export packaging and MOQ for aseptic pulp?',
        a: 'AIVA Enterprises supplies aseptic fruit pulps in 215 kg to 220 kg food-grade aseptic bags inside steel or HDPE drums (80 drums per 20ft FCL), with a minimum order quantity of one 20ft container.',
      },
    ],
  },
  concentrates: {
    label: 'Concentrates',
    title: 'Fruit Concentrates',
    description: "Explore AIVA's high-Brix fruit concentrates — Totapuri Mango, White Guava, and Banana Concentrate — for beverage manufacturing, bulk export from India.",
    intro: 'AIVA supplies high-Brix fruit concentrates for beverage and juice manufacturing, produced to consistent specification for reliable formulation at scale. The range includes Totapuri Mango, White Guava, and Banana Concentrate.',
    faqs: [
      {
        q: 'What is the difference between aseptic fruit pulp and fruit concentrate?',
        a: 'Fruit concentrates undergo vacuum evaporation to remove water and raise Brix levels (typically 20° to 30°+ Brix), reducing shipping volume and freight costs for large-scale beverage and juice manufacturers.',
      },
      {
        q: 'Which fruit concentrates does AIVA Enterprises export?',
        a: 'We export Totapuri Mango Concentrate (28° Min Brix), White Guava Concentrate (20° Min Brix), and Banana Concentrate (30° Min Brix) in 215 kg aseptic bag-in-drum packaging.',
      },
    ],
  },
  'iqf-fruits': {
    label: 'IQF fruits',
    title: 'IQF Fruits Bulk Exporter & Supplier',
    description: 'AIVA supplies Individually Quick Frozen (IQF) fruits — Mango Dices, Banana Dices, Guava Dices, and Strawberry — for global foodservice and manufacturing.',
    intro: 'Our Individually Quick Frozen (IQF) fruits lock in flavour, colour, and nutrition at the point of harvest, giving foodservice and manufacturing customers a consistent, ready-to-use ingredient. The range includes Mango Dices, Banana Dices, Guava Dices, and Strawberry.',
    faqs: [
      {
        q: 'How does IQF frozen fruit processing preserve quality?',
        a: 'Individually Quick Frozen (IQF) processing rapidly freezes each fruit piece at -35°C to -40°C, preventing large ice crystal formation so the fruit retains its natural texture, colour, and nutrients upon thawing.',
      },
      {
        q: 'What packaging and cold-chain terms apply to IQF fruit exports?',
        a: 'AIVA exports IQF fruits in 10 kg and 20 kg poly-lined food-grade cartons shipped in -18°C reefer containers under FOB, CIF, or CFR Incoterms.',
      },
    ],
  },
  'iqf-frozen': {
    label: 'Frozen',
    title: 'Frozen Vegetables & Herbs',
    description: "AIVA's frozen range includes French Fries, Coriander & Green Chilli, Mint, Onion, and Tomato — IQF processed for bulk export with 24-month shelf life.",
    intro: 'AIVA blast-freezes and IQF-processes a range of vegetables and herbs for global export, holding a 24-month shelf life without compromising on quality. The range includes French Fries, Coriander & Green Chilli, Mint, Onion, and Tomato.',
    faqs: [
      {
        q: 'What frozen vegetables, fries, and herbs does AIVA supply in bulk?',
        a: 'Our frozen range includes 6mm and 9mm par-fried French Fries as well as IQF Coriander & Green Chilli, Mint, Onion Dices, and Tomato for QSR chains, HoReCa kitchens, and industrial sauce makers.',
      },
      {
        q: 'What is the shelf life of AIVA frozen products?',
        a: 'All AIVA IQF and blast-frozen products carry a 24-month shelf life when stored continuously at -18°C or below.',
      },
    ],
  },
  vegetables: {
    label: 'IQF Vegetables',
    title: 'IQF Vegetables',
    description: 'AIVA exports IQF vegetables — Sweet Corn, Mushroom, Green Peas, Mix Vegetables, Spinach, and Okra — blast frozen for quality and freshness in global markets.',
    intro: 'Our IQF vegetable range is blast frozen shortly after harvest to preserve freshness, texture, and nutritional value for global markets. The range includes Sweet Corn, Mushroom, Green Peas, Mix Vegetables, Spinach, and Okra.',
    faqs: [
      {
        q: 'Why do global food buyers source IQF vegetables from India?',
        a: 'Indian IQF vegetables such as Green Peas, Sweet Corn, Okra, Spinach, and Button Mushrooms offer year-round availability, competitive export pricing, and BRCGS / FSSC 22000 certified processing.',
      },
      {
        q: 'Can we order mixed containers of IQF vegetables?',
        a: 'Yes, AIVA Enterprises supports mixed 20ft and 40ft reefer container loads combining multiple IQF vegetables and IQF fruits subject to export specification alignment.',
      },
    ],
  },
};

export function resolveCategorySlug(slug) {
  if (CATEGORY_ALIASES[slug]) return CATEGORY_ALIASES[slug];
  if (CATEGORIES.includes(slug)) return slug;
  return null;
}
