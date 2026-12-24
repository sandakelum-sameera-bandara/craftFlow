import type { Product } from "../types/product";
import { useParams } from "react-router";

interface ProductDetailsProps {
  product: Product;
  onClose: () => void;
}

function ProductDetails({product, onClose}: ProductDetailsProps) {

    const {productId} = useParams();


    return (
        <div>
            <div className='rounded-3xl border border-blue-200 bg-blue-50 p-6'>
                <div className='flex items-start justify-between gap-4'>
                    <h1>Product ID: {productId}</h1>
                    <h3 className='text-xl font-bold text-slate-900'>
                        {product.name}
                    </h3>

                    <button
                        type='button'
                        onClick={() => onClose()}
                        className='rounded-lg border border-slate-300 bg-white px-3 py-1 text-sm hover:bg-slate-100'
                    >
                        Close
                    </button>
                </div>

                <p className='mt-3 text-slate-700'>
                    {product.description}
                </p>

                <p className='mt-2 text-sm text-slate-600'>
                    Category: {product.category}
                </p>

                <p className='mt-2 font-bold text-slate-900'>
                    Rs. {product.price.toFixed(2)}
                </p>
            </div>

        </div>
    )
}

export default ProductDetails