export const DUMMY_PRODUCTS = [
  {
    _id: "benbrook-jacket-001",
    sku: "BB-JKT-2026-01",
    name: "Benbrook Heritage Tailored Wool Overcoat",
    brand: "Benbrook Atelier",
    category: "Outerwear",
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.9,
    reviewCount: 142,
    stock: 14,
    badge: "Best Seller",
    shortDescription:
      "Crafted from a heavyweight Italian wool blend with a structured silhouette, satin-lined interior, and timeless tailored lapels built for effortless layering.",
    description:
      "Elevate your everyday wardrobe with the Benbrook Heritage Tailored Wool Overcoat. Designed in our studio for modern versatility, this piece pairs sharp architectural tailoring with soft, breathable warmth. Whether layered over crisp shirting for formal occasions or styled casually with knitwear and denim, its clean drape and reinforced horn-style buttons deliver enduring luxury season after season.",
    highlights: [
      "70% virgin wool, 25% recycled polyamide, 5% cashmere blend",
      "Breathable silky viscose twill lining with interior welt pocket",
      "Structured notched lapel with precision topstitching",
      "Deep angled side pockets and double back vent for ease of movement",
      "Ethically produced by verified Benbrook partner ateliers",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85",
        alt: "Benbrook tailored coat front studio view",
        label: "Front View",
      },
      {
        url: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=85",
        alt: "Benbrook wool overcoat lifestyle street look",
        label: "Lifestyle Fit",
      },
      {
        url: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=1000&q=85",
        alt: "Overcoat fabric texture and collar detail",
        label: "Collar Detail",
      },
      {
        url: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=85",
        alt: "Layered outerwear silhouette side angle",
        label: "Side Silhouette",
      },
      {
        url: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1000&q=85",
        alt: "Curated wardrobe rack presentation",
        label: "Collection Edit",
      },
    ],
    colors: [
      { name: "Midnight Navy", hex: "#1E3A8A" },
      { name: "Warm Camel", hex: "#C29B61" },
      { name: "Charcoal Slate", hex: "#374151" },
      { name: "Ivory Cream", hex: "#F3EFE6" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    specifications: [
      { label: "Material", value: "70% Virgin Wool, 25% Polyamide, 5% Cashmere" },
      { label: "Lining", value: "100% Breathable Viscose Satin" },
      { label: "Fit Type", value: "Tailored Regular Fit" },
      { label: "Closure", value: "Single-Breasted 3-Button Front" },
      { label: "Care", value: "Dry Clean Only" },
      { label: "Weight", value: "1.15 kg (Mid-to-Heavyweight)" },
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Amara O.",
        date: "November 28, 2026",
        rating: 5,
        title: "Immaculate drape and super warm",
        comment:
          "The fabric feels substantial without being bulky. I wore the Midnight Navy over a knit sweater all week and got compliments every day.",
        verified: true,
      },
      {
        id: "rev-2",
        author: "Daniel K.",
        date: "November 19, 2026",
        rating: 5,
        title: "Worth every penny",
        comment:
          "True to size, clean stitching, and the interior pocket easily holds a phone and wallet. Packaging was also very neat.",
        verified: true,
      },
      {
        id: "rev-3",
        author: "Sophia M.",
        date: "November 04, 2026",
        rating: 4,
        title: "Classic staple piece",
        comment:
          "Love the silhouette and color depth. Sleeves are slightly long on me at 5'4, which an easy cuff fixed, otherwise perfection.",
        verified: true,
      },
    ],
  },
  {
    _id: "benbrook-sneaker-002",
    sku: "BB-SNK-2026-02",
    name: "Benbrook Minimalist Leather Court Sneakers",
    brand: "Benbrook Footwear",
    category: "Footwear",
    price: 129.0,
    originalPrice: 165.0,
    rating: 4.8,
    reviewCount: 96,
    stock: 22,
    badge: "Trending",
    shortDescription:
      "Full-grain calfskin leather sneakers engineered with an ergonomic memory-foam footbed and hand-stitched natural rubber cupsole.",
    description:
      "Built to bridge tailored smart-casual dressing and weekend comfort, the Benbrook Minimalist Leather Court Sneakers feature supple full-grain leather uppers that soften beautifully with every wear. A breathable perforated lining and cushioned arch support keep you comfortable from morning commutes to evening plans.",
    highlights: [
      "100% supple full-grain leather upper",
      "Cushioned anatomical memory-foam insole",
      "Abrasion-resistant stitched rubber cupsole",
      "Waxed organic cotton flat laces",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist sneakers three-quarter angle",
        label: "Profile View",
      },
      {
        url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=85",
        alt: "Casual sneaker side elevation",
        label: "Side Angle",
      },
      {
        url: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85",
        alt: "Everyday footwear street shot",
        label: "Street Style",
      },
      {
        url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85",
        alt: "Detailed sole and stitching view",
        label: "Sole Detail",
      },
    ],
    colors: [
      { name: "Optic White", hex: "#F9FAFB" },
      { name: "Cobalt Accent", hex: "#2563EB" },
      { name: "Obsidian Black", hex: "#111827" },
    ],
    sizes: ["39", "40", "41", "42", "43", "44"],
    specifications: [
      { label: "Upper", value: "Full-Grain Calfskin Leather" },
      { label: "Sole", value: "Natural Vulcanized Rubber" },
      { label: "Insole", value: "Removable Memory Foam" },
      { label: "Lining", value: "Moisture-Wicking Microfiber" },
    ],
    reviews: [
      {
        id: "rev-201",
        author: "Tunde A.",
        date: "December 01, 2026",
        rating: 5,
        title: "Zero break-in time needed",
        comment:
          "Wore them straight out of the box for a full day of walking. Extremely comfortable and pairs effortlessly with chinos.",
        verified: true,
      },
    ],
  },
  {
    _id: "benbrook-bag-003",
    sku: "BB-BAG-2026-03",
    name: "Benbrook Structured Pebble Leather Tote",
    brand: "Benbrook Leather Goods",
    category: "Accessories",
    price: 159.5,
    originalPrice: 199.0,
    rating: 4.9,
    reviewCount: 74,
    stock: 9,
    badge: "Limited Drop",
    shortDescription:
      "Architectural everyday carryall featuring a padded 15-inch laptop sleeve, magnetic top closure, and brushed palladium hardware.",
    description:
      "Designed for workdays, flights, and everything in between, the Benbrook Structured Pebble Leather Tote combines refined minimalism with thoughtful organization. Reinforced shoulder straps and protective metal base feet ensure lasting shape and durability.",
    highlights: [
      "Scratch-resistant pebble-grained vegan & calf leather options",
      "Dedicated padded 15-inch laptop compartment",
      "Zippered interior valuables pocket + key leash",
      "Protective bottom studs for upright structure",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
        alt: "Structured leather tote front",
        label: "Front View",
      },
      {
        url: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",
        alt: "Tote bag studio angle",
        label: "Studio Angle",
      },
      {
        url: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85",
        alt: "Leather bag close-up texture",
        label: "Hardware & Grain",
      },
      {
        url: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1000&q=85",
        alt: "Carried tote lifestyle shot",
        label: "Lifestyle Carry",
      },
    ],
    colors: [
      { name: "Espresso Brown", hex: "#4A2C2A" },
      { name: "Jet Black", hex: "#18181B" },
      { name: "Sapphire Blue", hex: "#1D4ED8" },
    ],
    sizes: ["One Size"],
    specifications: [
      { label: "Dimensions", value: "38cm W × 29cm H × 14cm D" },
      { label: "Laptop Fit", value: "Up to 15-inch MacBook / Ultrabook" },
      { label: "Hardware", value: "Brushed Silver-Tone Alloy" },
      { label: "Strap Drop", value: "26cm Reinforced Shoulder Straps" },
    ],
    reviews: [
      {
        id: "rev-301",
        author: "Chidinma E.",
        date: "November 22, 2026",
        rating: 5,
        title: "My go-to work bag",
        comment:
          "Holds my laptop, charger, notebook, and water bottle without losing its crisp shape. The pebble finish resists scuffs wonderfully.",
        verified: true,
      },
    ],
  },
  {
    _id: "benbrook-watch-004",
    sku: "BB-WTC-2026-04",
    name: "Benbrook Chronograph Sapphire Dress Watch",
    brand: "Benbrook Horology",
    category: "Watches",
    price: 215.0,
    originalPrice: 280.0,
    rating: 4.7,
    reviewCount: 63,
    stock: 7,
    badge: "Curated Pick",
    shortDescription:
      "40mm brushed stainless steel case with anti-reflective sapphire crystal, sunray dial, and quick-release Italian leather strap.",
    description:
      "Precision meets understated elegance in the Benbrook Chronograph Sapphire Dress Watch. Built with Japanese quartz accuracy and water resistance up to 5 ATM, its slim 9.2mm profile slides effortlessly beneath a shirt cuff.",
    highlights: [
      "Scratch-proof sapphire crystal glass",
      "316L surgical-grade stainless steel case",
      "5 ATM (50m) water resistance",
      "Tool-free quick-release strap mechanism",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
        alt: "Minimalist chronograph dress watch dial",
        label: "Dial Face",
      },
      {
        url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        alt: "Watch worn on wrist",
        label: "On Wrist",
      },
      {
        url: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=85",
        alt: "Timepiece side crown detail",
        label: "Crown Detail",
      },
      {
        url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=85",
        alt: "Watch flat lay presentation",
        label: "Flat Lay",
      },
    ],
    colors: [
      { name: "Silver / Deep Blue", hex: "#1E40AF" },
      { name: "Rose Gold / Cognac", hex: "#B45309" },
      { name: "Matte Black", hex: "#111827" },
    ],
    sizes: ["40mm"],
    specifications: [
      { label: "Case Diameter", value: "40mm (9.2mm Thin)" },
      { label: "Crystal", value: "Anti-Reflective Sapphire" },
      { label: "Movement", value: "Japanese Precision Quartz Chronograph" },
      { label: "Water Resistance", value: "5 ATM / 50 Meters" },
    ],
    reviews: [
      {
        id: "rev-401",
        author: "Michael R.",
        date: "November 15, 2026",
        rating: 5,
        title: "Clean dial and sturdy strap",
        comment:
          "Looks far more expensive in person. The sunray dial catches light subtly without feeling flashy.",
        verified: true,
      },
    ],
  },
  {
    _id: "benbrook-knit-005",
    sku: "BB-KNT-2026-05",
    name: "Benbrook Merino Ribbed Crewneck Sweater",
    brand: "Benbrook Atelier",
    category: "Knitwear",
    price: 94.0,
    originalPrice: 120.0,
    rating: 4.8,
    reviewCount: 118,
    stock: 19,
    badge: "Essential",
    shortDescription:
      "Ultra-soft 100% extra-fine Australian merino wool knit featuring temperature-regulating breathability and double-ribbed cuffs.",
    description:
      "A cornerstone of the Benbrook wardrobe. Spun from 19.5-micron extra-fine merino wool, this crewneck delivers breathable warmth without itchiness and resists pilling through repeated wear.",
    highlights: [
      "100% RWS-certified extra-fine merino wool",
      "Naturally breathable and odor-resistant",
      "Linked collar and cuffs that retain shape",
      "Versatile midweight 7-gauge fisherman rib",
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85",
        alt: "Merino wool sweater front display",
        label: "Front View",
      },
      {
        url: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85",
        alt: "Folded knitwear texture close up",
        label: "Knit Texture",
      },
      {
        url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=85",
        alt: "Apparel color collection flatlay",
        label: "Styled Look",
      },
      {
        url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1000&q=85",
        alt: "Soft wool sleeve detail",
        label: "Fabric Detail",
      },
    ],
    colors: [
      { name: "Ocean Blue", hex: "#3B82F6" },
      { name: "Oatmeal Heather", hex: "#D6D3CD" },
      { name: "Forest Pine", hex: "#14532D" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    specifications: [
      { label: "Fiber", value: "100% Extra-Fine Merino Wool" },
      { label: "Knit Gauge", value: "7-Gauge Ribbed Knit" },
      { label: "Care", value: "Hand Wash Cold / Dry Flat" },
      { label: "Fit", value: "Relaxed Tailored Fit" },
    ],
    reviews: [
      {
        id: "rev-501",
        author: "Elena V.",
        date: "November 29, 2026",
        rating: 5,
        title: "So soft against the skin",
        comment:
          "No scratchiness at all. Ocean Blue is rich and vibrant, just like the photos.",
        verified: true,
      },
    ],
  },
];

export const getDummyProductById = (id) => {
  if (!id) return DUMMY_PRODUCTS[0];
  return (
    DUMMY_PRODUCTS.find((item) => item._id === id) ||
    DUMMY_PRODUCTS[0]
  );
};

export const getRelatedDummyProducts = (currentId) => {
  return DUMMY_PRODUCTS.filter((item) => item._id !== currentId).slice(0, 4);
};
