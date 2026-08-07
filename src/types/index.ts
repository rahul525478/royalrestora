export interface MenuItem {
  id: string;
  name: string;
  bengaliName: string;
  category: 'biryani' | 'mughlai' | 'chinese' | 'continental';
  price: number;
  description: string;
  image: string;
  rating: number;
  orderCount: number;
  tag?: string;
  isVeg: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  quote: string;
  tag: string;
  initial: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
}
