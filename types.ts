export type Category = 'earrings' | 'scrunchies' | 'bows';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  colors?: string[];
  isNew?: boolean;
}

export interface Deal {
  id: string;
  title: string;
  items: string[];
  price: number;
  image: string;
  originalPrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}