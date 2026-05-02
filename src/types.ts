/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Vertical = 'mobile' | 'fashion' | 'all';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface MobileSpecifications {
  material: string;
  dimensions: string;
  weight: string;
  packageContents: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  vertical: 'mobile' | 'fashion';
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  isTrending: boolean;
  isBestseller: boolean;
  bundleEligible: boolean;
  description: string;
  
  // Mobile specific
  compatibility?: string[];
  colors?: ColorVariant[];
  specifications?: MobileSpecifications | any;
  
  // Fashion specific
  gender?: 'men' | 'women' | 'unisex';
  variants?: { type: 'color' | 'size'; options: string[] };
  material?: string;
}

export interface Bundle {
  id: string;
  name: string;
  tagline: string;
  vertical: 'mobile' | 'fashion' | 'mixed';
  productIds: string[];
  bundlePrice: number;
  image: string;
  compatibility?: string[];
  isFlashDeal: boolean;
  flashDealEnds?: string;
}

export interface CartItem {
  cartId: string;
  productId: string;
  product: Product;
  quantity: number;
  variant?: string;
  model?: string;
  isBundle?: boolean;
  bundleId?: string;
}
