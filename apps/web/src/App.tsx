
import Header from "./components/Header";
import Section from "./components/Section";
import PageContainer from "./components/PageContainer";
import ProductCatalogue from "./components/ProductCatalogue";

function App() {
  return (
    <PageContainer>
      <Header />

      <Section title="Our Products">
        <ProductCatalogue/>
      </Section>
    </PageContainer>
  );
}

export default App;
