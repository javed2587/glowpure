// Shared data types used across the app.

export interface ProductVideo {
  /** 'mp4' = a video file (public/videos/... or any URL), 'youtube' = YouTube video id */
  type: 'mp4' | 'youtube';
  src: string;
  poster?: string;
}

export interface Product {
  id: string; // used in the URL: /product/:id
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number; // shows a "sale" price when set
  size: string;
  images: string[]; // first image is the main one
  video?: ProductVideo;
  benefits: string[];
  howToUse: string;
  badge?: string; // e.g. "Best Seller"
  rating: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Review {
  name: string;
  city: string;
  rating: number;
  text: string;
  product: string;
  avatar?: string;
}

export interface VideoItem {
  title: string;
  video: ProductVideo;
}
