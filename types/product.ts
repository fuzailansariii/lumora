export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  images?: string[];
  sizes?: string[];
  covers?: string[];
}