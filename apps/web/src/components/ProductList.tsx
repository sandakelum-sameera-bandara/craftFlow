
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
  addToShortList: (product: Product) => void;
};

function ProductList({ products, onViewDetails, addToShortList}: ProductListProps) {
    if(products.length === 0){
        return(
            <p className="rounded-lg bg-white p-8 text-center text-slate-500">
                No products available.
            </p>
        );
    }

    return(
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={onViewDetails}
                    addToShortList={addToShortList}
                    />
            ))}
        </div>
    );
}

export default ProductList;
