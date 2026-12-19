
export type ProductStatus = "ACTIVE" | "INACTIVE";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  isActive: boolean;
  category: string;
  stockQuantity: number;
};

export interface ProductCardProps {
    product: Product;
    onViewDetails: (product: Product) => void;
    addToShortList: (product: Product) => void;
}
