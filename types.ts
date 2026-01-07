
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'box' | 'meal' | 'snack';
  calories: number;
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  avatar: string;
}

export type ViewState = 'home' | 'catalog' | 'checkout' | 'success';
