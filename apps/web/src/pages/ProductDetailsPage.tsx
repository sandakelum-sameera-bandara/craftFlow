
import { useNavigate, useParams } from "react-router";
import { products } from "../data/products";
import ProductDetails from "../components/ProductDetails";

function ProductDetailsPage() {
    const { productId } = useParams();

    const navigate = useNavigate();

    const product = products.find(
        (item) => item.id === Number(productId)
    );

    if (!product) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">
                    Product not found
                </h1>
                <p className="mt-2 text-slate-600">
                    The requested product does not exist.
                </p>
            </div>
        );
    }

    return (
        <section className="mx-auto max-w-4xl p-6">
            <ProductDetails
                product={product}
                onClose={() => navigate("/products")}
            />
        </section>
    );
}

export default ProductDetailsPage;
