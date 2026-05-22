export interface Product {
  id: string;
  title: string;
  images: string[];
  price: number;
  originalPrice?: number;
  category: string;
  shortDescription: string;
  specifications: Record<string, string>;
  amazonLink: string;
  seoDescription: string;
  tags: string[];
  inStock: boolean;
  advantages: string[];
  considerations: string[];
  featuredImageAlt: string;
  rating?: number;
  reviewsCount?: number;
}

export interface Category {
  id: string;
  name: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Products' },
  { id: 'smartphones', name: 'Smartphones' },
  { id: 'laptops', name: 'Laptops' },
  { id: 'gaming', name: 'Gaming' },
  { id: 'audio', name: 'Audio' },
  { id: 'wearables', name: 'Wearables' },
  { id: 'accessories', name: 'Accessories' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'macbook-pro-m3-max',
    title: 'MacBook Pro M3 Max',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh0FwMkc9TOwMTiAYDMtbZTlihH_k2Ckt5BEgsmy9SzU2F7jGoD8mVd4YPX-Jb0-N5lSY_8JSHb4S9Umt7lH55-pXoQWTQbv8icbSlc4jTehmTQDL4cJ7sAJJxwVGjJvVTHbn4JEyWHFxW5E5cr1PxwmvApVQSR4RsogzovejyXzqbuuSIzD8ApgKRjOfgx3AR_BjMAtFnA8bwELQkn9FIptRwBwIxtAEtp-5wA1WTN9yxc7hQuX-a0DRlAP2fqcJ5eepoSb0O1ck',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAHdCj4GSZzDr5HnrbkVrcW7Y0i3bCeEHsKoHFl88WitcZ4NtTy42ERO3kAK-deE5lRgsdmHvm4YXwUrw_eiefI1Yi7_tDa36mwLNkVjDWFOClEMG2b8doiiXfRpN4WrF1bs01TwUZMf38Z8Vs_xDfYGEznpDAlScq0uEVXv3Rrv0_TWa_B8DV-sWYUvr7K-TOwiNHx0JmwoOSYxLtAQJPjC5Ja0vetfevHuB0hesk9_jG_cLqxcxCZmZ2A59T-x_D-aqv5a9y49M0',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAA6aalvU4GoIOLkY_mwBSVM4upiUFZ51c_UQWlGZunSqVkPYxPf6oYDcaduEwrVQIiLyfJOkeQqJXHihBjcA9vMmem7LHg-lj37IwLPHGbM04nhsi3CslbW6S0up_kwmPVhNYPjsgQV_XNbThqMuS88OBuLES7w3lh7etJlC-lYHh-fvOCB8RGPlkRv3ZAqP0TNria5h3F_IZujnm2Q6pKQiyD8x2LwQdvcRcTSQPKWGgvgn3vDCwMXXxOigMYNz_Zrssst1_zkyw'
    ],
    price: 2499,
    originalPrice: 2799,
    category: 'laptops',
    shortDescription: 'The most powerful laptop ever built for creators, featuring the revolutionary M3 Max architecture and industry-leading battery efficiency.',
    specifications: {
      Display: '14.2" Liquid Retina XDR (3024 x 1964), 120Hz',
      Processor: 'Apple M3 Max (14-core CPU, 30-core GPU)',
      Memory: '36GB Unified Memory',
      Storage: '1TB SSD Storage',
      Connectivity: 'Wi-Fi 6E, Bluetooth 5.3, MagSafe 3',
      Ports: '3x Thunderbolt 4, HDMI, SDXC, Headphone Jack',
      Battery: 'Up to 22 hours runtime'
    },
    amazonLink: 'https://www.amazon.com/dp/B0CM59QM89',
    seoDescription: 'Buy MacBook Pro M3 Max - Experience ultimate performance with 36GB RAM, 1TB SSD, and M3 Max chip on Aether Electronics.',
    tags: ['M3 MAX CHIP', '120HZ LIQUID RETINA', '36GB RAM'],
    inStock: true,
    advantages: [
      'Industry-leading power efficiency',
      'Best-in-class display quality',
      'Robust port selection for pros'
    ],
    considerations: [
      'High initial price point',
      'Non-upgradeable hardware components'
    ],
    featuredImageAlt: 'A sleek, silver high-end laptop resting on a minimalist white marble desk. The lighting is bright and even, highlighting the metallic texture and precise edges.',
    rating: 4.9,
    reviewsCount: 142
  },
  {
    id: 'iphone-15-pro-max',
    title: 'iPhone 15 Pro Max',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAc6xFj4jOfG67lroSSF0H9qZYJza6t3WoLSXPc_uqsgb7mBRTIWUu12JN7-SmRGvqo_0m14fwZe9O75-ftzF1PhKXJB5JkTVb4rqapjVf0xQoGorQxSHGBEveE7qYxaRhFuVWm9s2cGJ47tZlTrd4azdCq8n9KZqWDSnUAZxVNMVoBYEJviaO38C791U9v8Mu-Rxr5TkR_MHVBqi-A8g6UgXBCZnXLtwtyvVZ7SBZ1oKlxJqXCUIyd28GQP7YQwqNXUjRuOyJPH78'
    ],
    price: 1199,
    originalPrice: 1299,
    category: 'smartphones',
    shortDescription: 'Forged in titanium and featuring the ground-breaking A17 Pro chip, this is the ultimate tool for capture and connection.',
    specifications: {
      Display: '6.7" Super Retina XDR OLED, 120Hz',
      Processor: 'Apple A17 Pro (6-core)',
      Camera: '48MP Main, 12MP Ultra Wide, 12MP 5x Telephoto',
      Memory: '8GB RAM',
      Storage: '256GB Storage',
      Connectivity: '5G, Wi-Fi 6E, Bluetooth 5.3, Ultra Wideband 2',
      Ports: 'USB-C (supports USB 3)'
    },
    amazonLink: 'https://www.amazon.com/dp/B0CHX582G5',
    seoDescription: 'Find iPhone 15 Pro Max at Aether Electronics - Titanium design, A17 Pro, 5x telephoto camera. Read specifications, reviews, and advantages.',
    tags: ['TITANIUM', 'A17 PRO', '5X ZOOM'],
    inStock: true,
    advantages: [
      'Premium lightweight Titanium build',
      'Unparalleled mobile gaming performance',
      'Advanced 5x optical telephoto lens'
    ],
    considerations: [
      'USB-C speed requires separate high-speed cable',
      'Bulky form factor for small hands'
    ],
    featuredImageAlt: 'Close up shot of a titanium smartphone showing the elegant camera lenses and textured matte glass back at a dynamic angle.',
    rating: 4.8,
    reviewsCount: 310
  },
  {
    id: 'sony-wh-1000xm5',
    title: 'Sony WH-1000XM5',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDTI9nf5j1An2CBlAg48iapka6fwF07sySlX6RZgnTLJmRBs37aUua5m6BdO2xgwXh9e29BB5eaZsSCkPul2NTV0PpMvvzYT40gCo9tnVffzzlWvg35a5CCEICPjsu0lxk9TET0VM34DiXozxRyb6FTHFN5UKlyFvepxtXTVvSsyPOOkIxrat9jmI2IZFJR7NrY-Je17s0cMDMHHtU22ncdXF5JEAkfi_j7yfMhkzPA0UOgN33V13-Z9PCjG6cz2O4kckhDSXL2WoU'
    ],
    price: 348,
    originalPrice: 399,
    category: 'audio',
    shortDescription: 'Unprecedented noise cancellation and high-resolution audio. Crafted for the ultimate silent listening experience.',
    specifications: {
      Type: 'Over-ear Wireless Headphones',
      Drivers: '30mm High-Compliance Drivers',
      'Noise Cancellation': 'Industry-leading Active Noise Cancellation (ANC)',
      'Battery Life': 'Up to 30 hours (ANC ON), 40 hours (ANC OFF)',
      Connectivity: 'Bluetooth 5.2, Multipoint Connection',
      Codecs: 'LDAC, AAC, SBC'
    },
    amazonLink: 'https://www.amazon.com/dp/B09XS7JWHH',
    seoDescription: 'Read the Sony WH-1000XM5 review on Aether Electronics - High fidelity wireless noise-canceling headphones with LDAC and 30-hour battery life.',
    tags: ['ANC KING', '30H BATTERY', 'LDAC'],
    inStock: true,
    advantages: [
      'Unbeatable active noise cancellation',
      'Extremely comfortable, lightweight design',
      'Exceptional voice call clarity'
    ],
    considerations: [
      'Do not fold as compactly as XM4 predecessor',
      'No official IP rating for water resistance'
    ],
    featuredImageAlt: 'Professional wireless noise-cancelling headphones in a soft matte black finish presented in a clean, elegant studio setup.',
    rating: 4.7,
    reviewsCount: 890
  },
  {
    id: 'galaxy-s24-ultra',
    title: 'Galaxy S24 Ultra',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdyBGRgjD4qtfix1xAMYaOXtmS2BxhfrijmRfYIEMvueVUJF0b9yTkvvVp50mJ4ZhjEluEKOFOSijL7CQ02SJ-d8KEL6MC2ij3SsoU53Afha9Lgg-X_a2ZV8mQhhgOXoprKofyNvEDuULYTcfzm3ND-HxcGcL8LHTXCMGLk0vog3NYHe-3o1HrQq3e16GjIEmQMC1fH41Crzv1OfE27Q5w-Oalnb9ZYntgFcZ2py8gibSyQYdhKSxuYiLAfClIZ4qd-2mvhfg0kuY'
    ],
    price: 1299,
    originalPrice: 1399,
    category: 'smartphones',
    shortDescription: 'Integrated AI features and an unmatched camera system redefine what a smartphone can achieve in 2024.',
    specifications: {
      Display: '6.8" Dynamic AMOLED 2X, QHD+, 120Hz, Gorilla Armor',
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      Camera: '200MP Main, 50MP + 10MP Telephoto, 12MP Ultra Wide',
      Stylus: 'Integrated S Pen included',
      Battery: '5000mAh with 45W Fast Charging'
    },
    amazonLink: 'https://www.amazon.com/dp/B0CSB4553B',
    seoDescription: 'Galaxy S24 Ultra specs, review, and affiliate buying guide. Features Snapdragon 8 Gen 3, S-Pen, and 200MP camera.',
    tags: ['AI-POWERED', '200MP CAM', 'SNAPDRAGON 8 GEN 3'],
    inStock: true,
    advantages: [
      'Outstanding glare-reducing flat screen',
      'Unrivaled camera versatility with 200MP sensor',
      'Seven years of software update commitment'
    ],
    considerations: [
      'Very large and heavy in-hand feel',
      'AI tools sometimes have latency'
    ],
    featuredImageAlt: 'A premium flagship smartphone in deep phantom black, showcasing its large vibrant display with minimal bezels.',
    rating: 4.8,
    reviewsCount: 154
  },
  {
    id: 'playstation-5-slim',
    title: 'PlayStation 5 Slim',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAVPQ7-xdDLRfTOoNyAc2tTPfQsNvT7Nk7COHHvkc9RnaSe88bkHf9qiUXNxMH_iw0H7dEbutDmLatPZ1W5sCV93SSOiHqfF4lM6omSll98p8CDfW4jkK2WfMOaDDwo4aLYAsCpL-vcsaZNZWjz1rGtC9eCJYccrbDlVGha9bt2Mlll5gaj8NP_PVKxQzUUPT4xB3s8IaztPngwP86KejxXKeQlOM9jHzJchEm86985nPLHfp13w8R6GCSNCuepfAkBxctEDGXFSGc'
    ],
    price: 499,
    originalPrice: 499,
    category: 'gaming',
    shortDescription: 'Experience lightning-fast loading and deeper immersion with support for haptic feedback and 3D Audio.',
    specifications: {
      Console: 'PlayStation 5 Slim (Disc Edition)',
      Storage: '1TB Custom High-Speed SSD',
      GPU: 'AMD Radeon RDNA 2-based engine (Ray Tracing)',
      Output: 'Support for 4K 120Hz TVs, HDR, 8K',
      Audio: '"Tempest" 3D AudioTech'
    },
    amazonLink: 'https://www.amazon.com/dp/B0CLT5RFLM',
    seoDescription: 'PS5 Slim console specs and pricing at Aether Electronics. Discover high-fidelity 4K gaming, Ray Tracing, and lightning-fast load times.',
    tags: ['4K GAMING', 'RAY TRACING', '1TB SSD'],
    inStock: true,
    advantages: [
      'More compact design than the original PS5',
      'Extremely fast load times with custom SSD',
      'DualSense controller haptic feedback'
    ],
    considerations: [
      'Stand for vertical placement sold separately',
      'Runs slightly loud under heavy graphic loads'
    ],
    featuredImageAlt: 'Next-generation white gaming console standing vertically in a minimalist oak entertainment center.',
    rating: 4.9,
    reviewsCount: 220
  },
  {
    id: 'ipad-pro-12-9',
    title: 'iPad Pro 12.9"',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAik_S03gNrldi9L7uocxM2uoVpUgY6rlXtvBETTf3nhKwG0spZxG005zXWlW-b5sTh92jvGPXIiN3L5QJUyjTAA0stgZlwvx0prD1T3zAsGBpgIHwWqOouVs137xicQJ27sWBSPEWg7ZTlT5ihKpc31NUS38N9CnnS7KCBUTv_pCNYM4qnuvjztxXpG8HFsWJOt_TehmE58rf11K6hjaMLcq0KFATVGcGc5ygND4V7iwRofr_HlfhW2VtEp7LIJ8tViJGUN4n4W3Q'
    ],
    price: 1099,
    originalPrice: 1199,
    category: 'accessories',
    shortDescription: 'The ultimate tablet experience, pushing the boundaries of what is possible with a Liquid Retina XDR display.',
    specifications: {
      Display: '12.9" Liquid Retina XDR Mini-LED, 120Hz ProMotion',
      Processor: 'Apple M2 Chip (8-core CPU, 10-core GPU)',
      Memory: '8GB RAM',
      Storage: '128GB SSD Storage',
      Connectivity: 'Wi-Fi 6E, Bluetooth 5.3, Thunderbolt/USB 4',
      Camera: '12MP Wide & 10MP Ultra Wide rear, LiDAR Scanner'
    },
    amazonLink: 'https://www.amazon.com/dp/B0BJM6PNSB',
    seoDescription: 'Shop iPad Pro 12.9-inch M2 at Aether Electronics. The professional standard for graphic design, video editing, and digital art.',
    tags: ['MINI-LED', 'M2 CHIP', 'WIFI 6E'],
    inStock: true,
    advantages: [
      'Stunning Liquid Retina XDR Mini-LED display',
      'M2 desktop-grade performance capabilities',
      'Seamless Apple Pencil hover support'
    ],
    considerations: [
      'Magic Keyboard and Apple Pencil sold separately',
      'Very expensive once configured for high storage'
    ],
    featuredImageAlt: 'A powerful digital tablet showing a vibrant graphic design project on its screen, held in a creative studio.',
    rating: 4.7,
    reviewsCount: 95
  }
];
