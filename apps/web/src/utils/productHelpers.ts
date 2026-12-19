import type { Product } from "../types/product";

export function filterProducts(
    products: Product[],
    searchTerm: string,
    showAvailableOnly: boolean
): Product[] {
  // Your implementation

    const normalisedSearchText = searchTerm.trim().toLowerCase();

  
    const filteredProducts = products.filter((product) => {
        const matchesTerm = 
            product.name.toLowerCase().includes(normalisedSearchText) || 
            product.category.toLowerCase().includes(normalisedSearchText);

        const matchesAvailability = !showAvailableOnly || product.isActive;
        return matchesTerm && matchesAvailability;

      
    });
    return filteredProducts;
}