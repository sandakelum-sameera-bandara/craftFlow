import { useState } from 'react'
import { products } from '../data/products';
import ProductList from './ProductList';
import type { Product } from '../types/product';

const ProductCatalogue = () => {

    const [searchTerm, setSearchTerm] = useState("");

    const [showAvailableOnly, setShowAvailableOnly] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

    const normalisedSearch = searchTerm.trim().toLowerCase();

    const filteredProducts = products.filter((product) => {
        const matchesSearch = 
            product.name.toLowerCase().includes(normalisedSearch) ||
            product.category.toLowerCase().includes(normalisedSearch);
        
        const matchesAvailability = !showAvailableOnly || product.isActive;

        return matchesSearch && matchesAvailability
    })

    function handleClearFilter(){
        setSearchTerm("")
        setShowAvailableOnly(false)
        setSelectedProduct(null)

    }

    function handleViewDetails(product: Product){
        setSelectedProduct(product)
    }


    return (
        <div className='space-y-8'>
            <div className='rounded-xl bg-white border border-slate-200 shadow-sm p-5'>
                <label 
                    htmlFor="product-search"
                    className='mb-2 text-sm font-semibold text-slate-700 block'
                >
                    Search Products
                </label>

                <input 
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder='Search by product name and category...'
                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100' 
                />

                <div className='mt-4 flex flex-wrap item-center justify-between gap-4'>
                    <label className='flex items-center gap-2 text-slate-700'>
                        <input 
                            type="checkbox"
                            checked={showAvailableOnly}
                            onChange={(event) => setShowAvailableOnly(event.target.checked)}
                            className='h-4 w-4 accent-blue-600' 
                        />
                        Show available products only
                    </label>

                    <button
                        type='button'
                        onClick={handleClearFilter}
                        className='rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100'
                    >
                        Clear filters
                    </button>
                </div>
            </div>

            <div className='text-sm text-slate-600'>
                Showing {filteredProducts.length} of {products.length} products
            </div>

            <ProductList
                products={filteredProducts}
                onViewDetails={handleViewDetails}
            />

            {selectedProduct && (
                <div className='rounded-3xl border border-blue-200 bg-blue-50 p-6'>
                    <div className='flex items-start justify-between gap-4'>
                        <h3 className='text-xl font-bold text-slate-900'>
                            {selectedProduct.name}
                        </h3>

                        <button
                            type='button'
                            onClick={() => setSelectedProduct(null)}
                            className='rounded-lg border border-slate-300 bg-white px-3 py-1 text-sm hover:bg-slate-100'
                        >
                            Close
                        </button>
                    </div>

                    <p className='mt-3 text-slate-700'>
                        {selectedProduct.description}
                    </p>

                    <p className='mt-2 text-sm text-slate-600'>
                        Category: {selectedProduct.category}
                    </p>

                    <p className='mt-2 font-bold text-slate-900'>
                        Rs. {selectedProduct.price.toFixed(2)}
                    </p>
                </div>
            )}
        </div>
    )
}

export default ProductCatalogue