
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Section from "./components/Section";
import PageContainer from "./components/PageContainer";
import { products } from "./data/products";
// import ProductCard from "../practice/day17-exercises";
// import PageContainer from "../practice/day17-exercises";

function App() {
  return (
    // <PageContainer>
    //     <ProductCard product={products[0]} isActive={true}/>

    // </PageContainer>
    <PageContainer>
      <Header />

      <Section title="Our Products">
        <ProductList products={products} />
      </Section>
    </PageContainer>
  );
}

export default App;
