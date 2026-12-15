import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Business Card",
    description: "Professional custom business cards.",
    price: 5.50,
    isActive: true,
    category: "Business Cards",
    stockQuantity: 120,
  
  },
  {
    id: 2,
    name: "Flyer",
    description: "High-quality promotional flyers.",
    price: 3.00,
    isActive: true,
    category: "Flyers",
    stockQuantity: 5,
  },
  {
    id: 3,
    name: "Poster",
    description: "Custom promotional poster printing.",
    price: 60.00,
    isActive: false,
    category: "Posters",
    stockQuantity: 0,
  },
  {
    id: 4,
    name: "Banner",
    description: "Custom promotional banner printing.",
    price: 100.00,
    isActive: true,
    category: "Banners",
    stockQuantity: 18,
  },
];