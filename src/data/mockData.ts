import { Product, Bundle } from './types';

export const PRODUCTS: Product[] = [
  // Mobile Accessories
  {
    id: 'm1',
    name: 'MagSafe Leather Case with Kickstand',
    brand: 'Spigen',
    vertical: 'mobile',
    category: 'cases',
    compatibility: ['iPhone 15 Pro', 'iPhone 15', 'iPhone 14 Pro', 'iPhone 14'],
    price: 1499,
    originalPrice: 2499,
    discount: 40,
    colors: [
      { name: 'Midnight', hex: '#000000' },
      { name: 'Forest Green', hex: '#2d4c3e' },
      { name: 'Saddle Brown', hex: '#8b4513' }
    ],
    images: [
      'https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541873676947-d79046122e2c?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 1240,
    stock: 50,
    isTrending: true,
    isBestseller: true,
    bundleEligible: true,
    description: 'A premium leather case that combines style and utility with MagSafe compatibility and a built-in metal kickstand.',
    specifications: {
      material: 'Genuine Top-Grain Leather',
      dimensions: '150 x 75 x 12 mm',
      weight: '35g',
      packageContents: ['Leather Case', 'Microfiber Cleaning Cloth']
    }
  },
  {
    id: 'm2',
    name: 'PowerCore 20K PD Power Bank',
    brand: 'Anker',
    vertical: 'mobile',
    category: 'powerbanks',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1609091839311-d536801027d3?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9,
    reviewCount: 3500,
    stock: 25,
    isTrending: true,
    isBestseller: true,
    bundleEligible: false,
    description: 'High-capacity power bank with Power Delivery charging for mobiles and tablets.',
    specifications: {
      material: 'Impact-resistant Polycarbonate',
      dimensions: '158 x 74 x 19 mm',
      weight: '345g',
      packageContents: ['Power Bank', 'USB-C Cable', 'Travel Pouch']
    }
  },
  {
    id: 'm3',
    name: 'Impact Protective Screen Guard',
    brand: 'Belkin',
    vertical: 'mobile',
    category: 'screenguards',
    compatibility: ['iPhone 15 Series', 'Samsung S24 Series', 'OnePlus 12'],
    price: 699,
    originalPrice: 999,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7,
    reviewCount: 560,
    stock: 120,
    isTrending: false,
    isBestseller: false,
    bundleEligible: true,
    description: 'Ultra-thin tempered glass with 9H hardness and edge-to-edge protection.',
    specifications: {
      material: 'Tempered Glass',
      dimensions: 'Custom per model',
      weight: '5g',
      packageContents: ['Screen Guard', 'Applicator Tray', 'Cleaning Kit']
    }
  },
  {
    id: 'm4',
    name: 'Thunderbolt 4 Braided Cable (2m)',
    brand: 'Belkin',
    vertical: 'mobile',
    category: 'cables',
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1589133415830-db0286477585?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.6,
    reviewCount: 890,
    stock: 45,
    isTrending: false,
    isBestseller: true,
    bundleEligible: true,
    description: 'Durable nylon-braided cable supporting up to 100W PD and fast data speeds.',
    specifications: {
      material: 'Double-braided Nylon',
      dimensions: '2 meters',
      weight: '60g',
      packageContents: ['C-to-C Cable', 'Silicone Cable Tie']
    }
  },
  {
    id: 'm5',
    name: 'AirPods Pro Silicone Armor Case',
    brand: 'Noise',
    vertical: 'mobile',
    category: 'other',
    price: 499,
    originalPrice: 799,
    discount: 37,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.5,
    reviewCount: 2300,
    stock: 200,
    isTrending: true,
    isBestseller: false,
    bundleEligible: true,
    description: 'Soft-touch silicone case for AirPods Pro with a secure carabiner.',
    specifications: {
      material: 'Liquid Silicone',
      dimensions: '60 x 45 x 24 mm',
      weight: '15g',
      packageContents: ['Armor Case', 'Carabiner']
    }
  },
  {
    id: 'm6',
    name: 'Fast Charging 30W Wall Adapter',
    brand: 'OnePlus Accessories',
    vertical: 'mobile',
    category: 'chargers',
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    images: [
      'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 1540,
    stock: 80,
    isTrending: false,
    isBestseller: true,
    bundleEligible: true,
    description: 'Compact and efficient fast charger compatible with all USB-C devices.',
    specifications: {
      material: 'Heat-resistant PC',
      dimensions: '45 x 45 x 30 mm',
      weight: '45g',
      packageContents: ['Wall Adapter']
    }
  },
  {
    id: 'm7',
    name: 'Aluminum Foldable Phone Stand',
    brand: 'UBON',
    vertical: 'mobile',
    category: 'stands',
    price: 899,
    originalPrice: 1499,
    discount: 40,
    images: [
      'https://images.unsplash.com/photo-1586105251261-72a756655bc1?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7,
    reviewCount: 670,
    stock: 120,
    isTrending: false,
    isBestseller: false,
    bundleEligible: true,
    description: 'Sturdy and portable stand for phones and tablets, adjustable angle.',
    specifications: {
      material: 'Aerospace Grade Aluminum',
      dimensions: '100 x 80 x 20 mm (folded)',
      weight: '120g',
      packageContents: ['Phone Stand']
    }
  },
  {
    id: 'm8',
    name: 'Airdopes 131 TWS Earbuds',
    brand: 'boAt',
    vertical: 'mobile',
    category: 'earphones',
    price: 999,
    originalPrice: 2990,
    discount: 66,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.3,
    reviewCount: 15000,
    stock: 500,
    isTrending: true,
    isBestseller: true,
    bundleEligible: false,
    description: 'Best-selling TWS with immersive sound and long battery life.',
    specifications: {
      material: 'Composite Plastic',
      dimensions: 'Charging Case: 50x50x25mm',
      weight: '40g',
      packageContents: ['Earbuds', 'Charging Case', 'USB-C Cable', 'Extra Tips']
    }
  },
  {
    id: 'm9',
    name: 'Armor Tough Smartwatch Band',
    brand: 'Noise',
    vertical: 'mobile',
    category: 'other',
    price: 799,
    originalPrice: 1299,
    discount: 38,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.6,
    reviewCount: 420,
    stock: 90,
    isTrending: true,
    isBestseller: false,
    bundleEligible: true,
    description: 'Rugged strap for smartwatches, durable and comfortable for sports.',
    specifications: {
      material: 'Fluorocarbon Rubber',
      dimensions: '22mm width',
      weight: '25g',
      packageContents: ['Watch Band']
    }
  },
  {
    id: 'm10',
    name: 'Grip-Tight PopSocket',
    brand: 'PopSockets',
    vertical: 'mobile',
    category: 'other',
    price: 399,
    originalPrice: 599,
    discount: 33,
    images: [
      'https://images.unsplash.com/photo-1586776193466-85df647ee538?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 12000,
    stock: 1000,
    isTrending: true,
    isBestseller: true,
    bundleEligible: true,
    description: 'Expandable grip and stand for your mobile device.',
    specifications: {
      material: 'Hard Plastic & TPU',
      dimensions: '39mm diameter',
      weight: '10g',
      packageContents: ['PopSocket']
    }
  },

  // Fashion Accessories
  {
    id: 'f1',
    name: 'Classic Chronograph Watch',
    brand: 'Titan',
    vertical: 'fashion',
    category: 'watches',
    gender: 'men',
    price: 7995,
    originalPrice: 9995,
    discount: 20,
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9,
    reviewCount: 880,
    stock: 15,
    isTrending: true,
    isBestseller: true,
    bundleEligible: true,
    description: 'A sophisticated timepiece with a stainless steel strap and sapphire glass.',
    material: 'Stainless Steel',
    variants: { type: 'color', options: ['Silver', 'Black', 'Blue'] },
    specifications: {
      caseDiameter: '42mm',
      strapWidth: '22mm',
      waterResistance: '5 ATM',
      warranty: '2 Years Manufacturer'
    }
  },
  {
    id: 'f2',
    name: 'Aviator Dark Gradient Sunglasses',
    brand: 'Fastrack',
    vertical: 'fashion',
    category: 'sunglasses',
    gender: 'unisex',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7,
    reviewCount: 1540,
    stock: 40,
    isTrending: true,
    isBestseller: false,
    bundleEligible: true,
    description: 'Iconic aviator sunglasses with UV protection and lightweight metal frames.',
    material: 'Metal Alloy',
    variants: { type: 'color', options: ['Black', 'Gold', 'Silver'] },
    specifications: {
      lensType: 'Polarized',
      frameSize: 'Medium',
      protection: '100% UV400'
    }
  },
  {
    id: 'f3',
    name: 'Heritage Leather Wallet',
    brand: 'Hidesign',
    vertical: 'fashion',
    category: 'wallets',
    gender: 'men',
    price: 1599,
    originalPrice: 2299,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 420,
    stock: 35,
    isTrending: false,
    isBestseller: true,
    bundleEligible: true,
    description: 'Handcrafted genuine leather wallet with multiple card slots and a sleek finish.',
    material: 'Full-Grain Leather',
    specifications: {
      slots: '8 Cards, 2 Cash Comps',
      dimensions: '11 x 9 x 1.5 cm'
    }
  },
  {
    id: 'f4',
    name: 'Saffiano Leather Tote Bag',
    brand: 'Carlton London',
    vertical: 'fashion',
    category: 'bags',
    gender: 'women',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1584917033904-491a84b2efbd?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 230,
    stock: 12,
    isTrending: true,
    isBestseller: false,
    bundleEligible: false,
    description: 'Elegant and spacious tote bag made from textured Saffiano leather.',
    material: 'Saffiano Synthetic Leather',
    specifications: {
      dimensions: '35 x 30 x 12 cm',
      storage: 'Large main compartment, 2 zip pockets'
    }
  },
  {
    id: 'f5',
    name: 'Elite Leather Belt',
    brand: 'Tommy Hilfiger',
    vertical: 'fashion',
    category: 'belts',
    gender: 'men',
    price: 2499,
    originalPrice: 3499,
    discount: 28,
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb8ec5522?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.6,
    reviewCount: 180,
    stock: 55,
    isTrending: false,
    isBestseller: false,
    bundleEligible: true,
    description: 'Premium reversible leather belt with a brushed metal buckle.',
    material: 'Spanish Leather',
    variants: { type: 'size', options: ['30', '32', '34', '36', '38'] },
    specifications: {
      width: '35mm',
      buckle: 'Zinc Alloy'
    }
  },
  {
    id: 'f6',
    name: 'Crystal Pendant Necklace',
    brand: 'Giva',
    vertical: 'fashion',
    category: 'jewellery',
    gender: 'women',
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    images: [
      'https://images.unsplash.com/photo-1535633302701-1f4864190e8f?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7,
    reviewCount: 1200,
    stock: 100,
    isTrending: true,
    isBestseller: true,
    bundleEligible: false,
    description: 'A delicate necklace featuring a sparkling Swarovski crystal pendant in sterling silver.',
    material: '925 Sterling Silver',
    specifications: {
      chainLength: '18 inches',
      pendantSize: '10mm'
    }
  },
  {
    id: 'f7',
    name: 'Washed Cotton Baseball Cap',
    brand: 'Puma',
    vertical: 'fashion',
    category: 'caps',
    gender: 'unisex',
    price: 899,
    originalPrice: 1299,
    discount: 30,
    images: [
      'https://images.unsplash.com/photo-1588850567047-3806b81a2801?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.5,
    reviewCount: 450,
    stock: 80,
    isTrending: false,
    isBestseller: false,
    bundleEligible: true,
    description: 'Comfortable 6-panel baseball cap with adjustable strap.',
    material: '100% Cotton',
    variants: { type: 'color', options: ['Navy Blue', 'Olive Green', 'Black'] },
    specifications: {
      size: 'Adjustable',
      washType: 'Garment Washed'
    }
  },
  {
    id: 'f8',
    name: 'Leather Key Organizer',
    brand: 'Orbitkey',
    vertical: 'fashion',
    category: 'keychains',
    gender: 'unisex',
    price: 2499,
    originalPrice: 3200,
    discount: 22,
    images: [
      'https://images.unsplash.com/photo-1582142839970-2b9e04b60f65?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9,
    reviewCount: 120,
    stock: 20,
    isTrending: true,
    isBestseller: false,
    bundleEligible: true,
    description: 'Premium top-grain leather key organizer that stops keys from jingling.',
    material: 'Top-Grain Leather',
    specifications: {
      capacity: 'Up to 7 keys',
      mechanism: 'Locking bolt'
    }
  },
  {
    id: 'f9',
    name: 'Small Crossbody Messenger',
    brand: 'Fossil',
    vertical: 'fashion',
    category: 'bags',
    gender: 'men',
    price: 4999,
    originalPrice: 6999,
    discount: 28,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8,
    reviewCount: 156,
    stock: 8,
    isTrending: false,
    isBestseller: false,
    bundleEligible: false,
    description: 'Compact messenger bag perfect for daily essentials and tablets.',
    material: 'Genuine Cowhide Leather',
    specifications: {
      dimensions: '22 x 25 x 5 cm',
      strap: 'Adjustable webbing'
    }
  },
  {
    id: 'f10',
    name: 'Gold Plate Hoop Earrings',
    brand: 'Kalyan Jewellers',
    vertical: 'fashion',
    category: 'jewellery',
    gender: 'women',
    price: 4500,
    originalPrice: 5500,
    discount: 18,
    images: [
      'https://images.unsplash.com/photo-1635767798638-3665ed5dc08b?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7,
    reviewCount: 85,
    stock: 10,
    isTrending: true,
    isBestseller: false,
    bundleEligible: false,
    description: 'Classic 14K gold-plated hoop earrings with a high-polish finish.',
    material: '14K Gold Plated Brass',
    specifications: {
      diameter: '30mm',
      thickness: '2mm'
    }
  }
];

export const BUNDLES: Bundle[] = [
  {
    id: 'b1',
    name: 'Daily Carry Kit',
    tagline: 'Essential protection for your device',
    vertical: 'mobile',
    productIds: ['m1', 'm3', 'm4', 'm10'],
    bundlePrice: 2199,
    image: 'https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&q=80&w=800',
    compatibility: ['iPhone 15 Pro', 'iPhone 15'],
    isFlashDeal: true,
    flashDealEnds: new Date(Date.now() + 86400000).toISOString() // 24 hours from now
  },
  {
    id: 'b2',
    name: 'Office Look Kit',
    tagline: 'Professional style for every meeting',
    vertical: 'fashion',
    productIds: ['f1', 'f3', 'f5'],
    bundlePrice: 9999,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    isFlashDeal: false
  },
  {
    id: 'b3',
    name: 'Gift Box Set',
    tagline: 'The perfect present for them',
    vertical: 'mixed',
    productIds: ['m8', 'f2', 'f8'],
    bundlePrice: 4899,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
    isFlashDeal: false
  }
];
