import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';
import { getProducts } from "../services/productService";
import ProductList from './ProductList';
import type { Product } from '../types/product';
import { filterProducts } from "../utils/productHelpers";

const ProductCatalogue = () => {

    const [searchTerm, setSearchTerm] = useState("");

    const [showAvailableOnly, setShowAvailableOnly] = useState(false);

    const [shortlist, setShortlist] = useState<Product[]>([])

    const navigate = useNavigate();

    const [products, setProducts] = useState<Product[]>([]);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState<string | null>(null)

    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        const controller = new AbortController();

        async function loadProducts(){
            try{
                setIsLoading(true)
                setError(null)

                const data = await getProducts(controller.signal);
                setProducts(data);
            } catch (error) {
                if(!controller.signal.aborted){
                    setError(
                        error instanceof Error 
                            ? error.message
                            : "Something went wrong"
                    )
                }

            } finally {
                if(!controller.signal.aborted){
                    setIsLoading(false)
                }
            }
        }
        loadProducts()
        return() => {
            controller.abort();
        }
    }, [retryCount])

    useEffect(() => {
        document.title = `CraftFlow | Shortlist (${shortlist.length})`;     
    }, [shortlist.length])

    if(isLoading){
        return <p>Loading products...</p>
    }

    if (error) {
        return (
            <section>
                <p>Error: {error}</p>

                <button
                    type="button"
                    onClick={() =>
                        setRetryCount((previous) => previous + 1)
                    }
                    className="rounded-xl bg-teal-500 px-3 py-2 text-white"
                >
                    Retry
                </button>
            </section>
        );
    }





    const filteredProducts = filterProducts(
        products,
        searchTerm,
        showAvailableOnly
    );

    function handleClearFilter(){
        setSearchTerm("")
        setShowAvailableOnly(false)
    }

    function handleViewDetails(product: Product) {
        navigate(`/products/${product.id}`);
    }



    function handleAddToShortlist(product: Product){
        setShortlist((previousShortList) => {
            const alreadyExist = previousShortList.some((item) => {
                return item.id === product.id
            })
            if(alreadyExist){
                return previousShortList
            }
            return [...previousShortList, product]

        })
    }

    function handleRemoveFromShortlist(productId: number) {
        setShortlist((previousShortlist) => {
            const removeProduct = previousShortlist.filter((item) => {
                return item.id !== productId
            })
            return removeProduct
        });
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
                    id="product-search"
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder='Search by product name and category...'
                    className='w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100' 
                />

                <div className='mt-4 flex flex-wrap items-center justify-between gap-4'>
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
                addToShortList={handleAddToShortlist}
                emptyMessage={
                    products.length === 0
                        ? "No products are available right now."
                        : "No products match your search or filters."
                }

            />



            <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-bold">
                    My Shortlist ({shortlist.length})
                </h2>

                {shortlist.length === 0 ? (
                    <p className="mt-4 text-slate-500">
                        Your shortlist is empty.
                    </p>
                ) : (
                    <div className="mt-4 space-y-3">
                        {shortlist.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center justify-between rounded-lg border p-4"
                            >
                                <div>
                                    <h3 className="font-semibold">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-slate-600">
                                        Rs. {product.price.toFixed(2)}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleRemoveFromShortlist(product.id)
                                    }
                                    className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}

export default ProductCatalogue