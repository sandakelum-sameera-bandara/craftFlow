
import type { ProductCardProps } from '../src/types/product';
interface ProductStatusProps {
    isActive: boolean;
}

type CombinedProps = ProductCardProps & ProductStatusProps;


function ProductCard ({ product, isActive }: CombinedProps ){
  return (
    <div className='bg-white border rounded-lg transition hover:-translate-y-1 gap-3'>
        <p>
            {product.name}
        </p>
        <p>
            {product.description}
        </p>
        <span className={
            isActive 
                ? "rounded-full bg-emarald-100 px-3 py-1 text-emarald-800"
                : "rounded-full bgred-100 px-3 py-1 text-red-800"
            }>

            {isActive ? "Available for ordering" : "Currently unavailable"}

        </span>

        {product.stockQuantity > 0 && 
            product.stockQuantity <10 && 
                (
                    <p className="mt-3 text-sm font-semibold text-amber-700 ">
                        Low Stock
                    </p>
            )
        }

        {product.stockQuantity === 0 && (
            <p className="mt-3 text-sm font-semibold text-red-700">
                Out of Stock
            </p>
        )}

    </div>
  )
}

export default ProductCard;

import { type ReactNode } from "react";


interface PageContainerProps {
    children: ReactNode;
}

function PageContainer ({ children }: PageContainerProps){
    return(
        <div>
            {children}
        </div>
    )
}