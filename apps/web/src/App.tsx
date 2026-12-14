import "./App.css";

type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    isActive: boolean;
};

type ProductCardProps = {
    product: Product;
};

function ProductCard({ product }: ProductCardProps) {
    return (
        <article className="product-card">
            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <strong>
                Rs. {product.price.toFixed(2)}
            </strong>

            <span
                className={
                    product.isActive
                        ? "status active"
                        : "status inactive"
                }
            >
                {product.isActive ? "Available" : "Unavailable"}
            </span>
        </article>
    );
}

const sampleProducts: Product[] = [
    {
        id: 1,
        name: "Business Card",
        description: "Professional custom business cards.",
        price: 5.50,
        isActive: true
    },
    {
        id: 2,
        name: "Flyer",
        description: "High-quality promotional flyers.",
        price: 3.00,
        isActive: true
    },
    {
        id: 3,
        name: "Poster",
        description: "Custom promotional poster printing.",
        price: 60.00,
        isActive: false
    },
    {
        id: 4,
        name: "Banner",
        description: "Custom promotional banner printing.",
        price: 100.00,
        isActive: false
    }
];

function App() {
    return (
        <main className="page">
            <header className="header">
                <h1>CraftFlow</h1>
                <p>Custom Printing and Design Services</p>
            </header>

            <section className="catalogue">
                <h2>Our Products</h2>

                <div className="product-grid">
                    {sampleProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
}

export default App;