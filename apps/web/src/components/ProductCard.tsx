
import type { ProductCardProps } from "../types/product";
import ProductStatus from "./ProductStatus"

function ProductCard({ product, onViewDetails, addToShortList }: ProductCardProps) {


    return(
        <article className="flex flex-col rounded-4xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">


            <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-slate-900">
                    {product.name}
                </h3>

                {product.price > 50 && (
                    <span className="rounded-full px-3 py-1 text-sm font-semibold bg-amber-100 text-amber-800">
                        Premium
                    </span>
                )}

            </div>

            <p className="mt-3 text-sm text-slate-600">
                {product.category}
            </p>

            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                {product.description}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3">
                <strong className="text-lg font-bold text-slate-900">
                    Rs. {product.price.toFixed(2)}
                </strong>
                <ProductStatus isActive={product.isActive} />
            </div>

            {product.stockQuantity === 0 && (
                <p className="mt-3 text-sm font-semibold text-red-700">
                    Out of Stock
                </p>
            )}

            {product.stockQuantity > 0 && 
                product.stockQuantity < 10 && (
                    <p className="mt-3 text-sm font-semibold text-amber-700">
                        Low Stock
                    </p>        
                )
            }

            <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="mt-5 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                View details
            </button>      
            <button
                type="button"
                onClick={() => addToShortList(product)}
                className="mt-5 rounded-full bg-slate-400 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
                >
                Add to shortlist
            </button>      
  

        </article>
    );
}

export default ProductCard;
