import { Product } from '../models/models';

// ============================================================
//  PRODUCTS - edit names, prices, images and videos here.
//  Images go in public/images/products/, videos in public/videos/
// ============================================================
export const PRODUCTS: Product[] = [
  {
    id: 'vitamin-c-serum',
    name: 'Vitamin C Glow Serum',
    tagline: 'Brightens dull skin in 14 days',
    description:
      'A lightweight, fast-absorbing serum with 15% Vitamin C and Niacinamide that fades dark spots, evens skin tone and gives you a natural, healthy glow.',
    price: 1899,
    oldPrice: 2499,
    size: '30 ml',
    images: ['images/products/serum.svg'],
    video: {
      type: 'mp4',
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'images/products/serum.svg',
    },
    benefits: ['Fades dark spots', 'Evens skin tone', 'Boosts collagen', 'Non-sticky formula'],
    howToUse: 'Apply 3-4 drops on clean face every morning before moisturizer and sunscreen.',
    badge: 'Best Seller',
    rating: 4.9,
  },
  {
    id: 'night-repair-cream',
    name: 'Night Repair Cream',
    tagline: 'Wake up to soft, glowing skin',
    description:
      'A rich overnight cream with Retinol, Shea Butter and Hyaluronic Acid that repairs, hydrates and renews your skin while you sleep.',
    price: 2199,
    size: '50 g',
    images: ['images/products/cream.svg'],
    benefits: ['Deep overnight hydration', 'Reduces fine lines', 'Repairs skin barrier'],
    howToUse: 'Massage a small amount on face and neck every night after cleansing.',
    badge: 'New',
    rating: 4.8,
  },
  {
    id: 'gentle-face-wash',
    name: 'Gentle Foaming Face Wash',
    tagline: 'Clean, fresh & never dry',
    description:
      'A pH-balanced foaming cleanser with Aloe Vera and Green Tea that removes dirt, oil and makeup without stripping natural moisture.',
    price: 899,
    oldPrice: 1099,
    size: '120 ml',
    images: ['images/products/facewash.svg'],
    benefits: ['Removes oil & dirt', 'Soothes with Aloe Vera', 'Suitable for all skin types'],
    howToUse: 'Use morning and night. Massage on wet face for 30 seconds and rinse.',
    rating: 4.7,
  },
  {
    id: 'rose-water-toner',
    name: 'Pure Rose Water Toner',
    tagline: 'Refresh, tone & hydrate',
    description:
      'Steam-distilled rose water toner that tightens pores, balances skin and preps it for better serum absorption.',
    price: 749,
    size: '150 ml',
    images: ['images/products/toner.svg'],
    benefits: ['Minimises pores', 'Instant freshness', '100% natural rose water'],
    howToUse: 'Spray or apply with cotton pad after face wash.',
    rating: 4.8,
  },
  {
    id: 'spf-50-sunscreen',
    name: 'Daily Glow Sunscreen SPF 50',
    tagline: 'Protection with no white cast',
    description:
      'A light, matte-finish broad spectrum SPF 50 PA++++ sunscreen that protects from UVA/UVB and blue light. Perfect under makeup.',
    price: 1499,
    oldPrice: 1799,
    size: '50 ml',
    images: ['images/products/sunscreen.svg'],
    benefits: ['SPF 50 PA++++', 'No white cast', 'Matte finish', 'Sweat resistant'],
    howToUse: 'Apply generously 15 minutes before going out. Re-apply every 3 hours.',
    badge: 'Summer Must-have',
    rating: 4.9,
  },
];
