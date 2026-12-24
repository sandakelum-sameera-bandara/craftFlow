
// import type { ProductCardProps } from '../src/types/product';
// interface ProductStatusProps {
//     isActive: boolean;
// }

// type CombinedProps = ProductCardProps & ProductStatusProps;


// function ProductCard ({ product, isActive }: CombinedProps ){
//   return (
//     <div className='bg-white border rounded-lg transition hover:-translate-y-1 gap-3'>
//         <p>
//             {product.name}
//         </p>
//         <p>
//             {product.description}
//         </p>
//         <span className={
//             isActive 
//                 ? "rounded-full bg-emarald-100 px-3 py-1 text-emarald-800"
//                 : "rounded-full bgred-100 px-3 py-1 text-red-800"
//             }>

//             {isActive ? "Available for ordering" : "Currently unavailable"}

//         </span>

//         {product.stockQuantity > 0 && 
//             product.stockQuantity <10 && 
//                 (
//                     <p className="mt-3 text-sm font-semibold text-amber-700 ">
//                         Low Stock
//                     </p>
//             )
//         }

//         {product.stockQuantity === 0 && (
//             <p className="mt-3 text-sm font-semibold text-red-700">
//                 Out of Stock
//             </p>
//         )}

//     </div>
//   )
// }

// export default ProductCard;

// import { type ReactNode } from "react";


// interface PageContainerProps {
//     children: ReactNode;
// }

// function PageContainer ({ children }: PageContainerProps){
//     return(
//         <div>
//             {children}
//         </div>
//     )
// }


import PageContainer from "../src/components/PageContainer";
import ProductStatus from "../src/components/ProductStatus";
import ProductList from "../src/components/ProductList";
import Section from "../src/components/Section";

import { products } from "../src/data/products";

function Day17Exercises() {
  return (
    <PageContainer>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10">

        <header>
          <h1 className="text-3xl font-bold text-slate-900">
            Day 17 Independent Exercises
          </h1>

          <p className="mt-2 text-slate-600">
            React Components, Props and Conditional Rendering
          </p>
        </header>

        {/* Exercise A - ProductStatus */}
        <Section title="Exercise A - ProductStatus Component">

          <div className="flex flex-wrap gap-4">
            <div>
              <p className="mb-2 text-sm font-medium text-slate-600">
                Active product
              </p>

              <ProductStatus isActive={true} />
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-slate-600">
                Inactive product
              </p>

              <ProductStatus isActive={false} />
            </div>
          </div>

        </Section>

        {/* Exercises B and C - ProductCard */}
        <Section title="Exercises B and C - Category and Stock Warnings">

          <p className="mb-5 text-sm text-slate-600">
            Check whether product categories, low-stock warnings
            and out-of-stock messages display correctly.
          </p>

          <ProductList products={products} />

        </Section>

        {/* Exercise D - Empty product list */}
        <Section title="Exercise D - Empty Product List">

          <ProductList products={[]} />

        </Section>

        {/* Exercise E - PageContainer */}
        <Section title="Exercise E - Component Composition">

          <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-semibold text-blue-900">
              PageContainer is working!
            </h3>

            <p className="mt-2 text-sm text-blue-800">
              This content is displayed inside PageContainer
              using the children prop.
            </p>
          </div>

        </Section>

      </main>
    </PageContainer>
  );
}

export default Day17Exercises;
