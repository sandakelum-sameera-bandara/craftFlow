import { products } from "../data/products";
import type { Product } from "../types/product";

export function getProducts(
    signal?: AbortSignal
): Promise<Product[]> {

    return new Promise((resolve, reject) => {

        const timeoutId = window.setTimeout(() => {
            signal?.removeEventListener("abort", handleAbort);

            resolve(products);
        }, 1000);

        function handleAbort() {
            window.clearTimeout(timeoutId);

            const error = new Error("Product request was cancelled");
            error.name = "AbortError";

            reject(error);
        }

        if (signal?.aborted) {
            handleAbort();
            return;
        }

        signal?.addEventListener("abort", handleAbort, {
            once: true
        });
    });
}