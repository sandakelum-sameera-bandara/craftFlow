
import type { ProductCardProps, ProductStatus } from "../types/product";


function ProductCard({ product }: ProductCardProps) {

    const status : ProductStatus = product.isActive
    ? "ACTIVE"
    : "INACTIVE";

    const statusClass = 
    status === "ACTIVE"
    ? "bg-emerald-100 text-emarald-800"
    : "bg-red-100 text-red-800"

    return(
        <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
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

            <p className="mt-2 flex-1 text-sm leading-6 text-slatr-600">
                {product.description}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3">
                <strong className="text-lg font-bold text-slate-900">
                    Rs. {product.price.toFixed(2)}
                </strong>

                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusClass}`}>
                    {status === "ACTIVE" ? "Availabe" : "Unavailable"}
                </span>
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

        </article>
    );
}

export default ProductCard;
