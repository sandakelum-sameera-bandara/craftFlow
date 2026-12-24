
import { BrowserRouter, Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import QuotationPage from "./pages/QuotationPage";

import MainLayout from "./layouts/MainLayout";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />

                    <Route
                        path="/products"
                        element={<ProductsPage />}
                    />

                    <Route
                        path="/products/:productId"
                        element={<ProductDetailsPage />}
                    />

                    <Route
                        path="/quotation"
                        element={<QuotationPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
