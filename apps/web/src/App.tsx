
import Header from "./components/Header";
import Section from "./components/Section";
import PageContainer from "./components/PageContainer";
import ProductCatalogue from "./components/ProductCatalogue";
// import EffectTimerPractice from "./components/EffectTimerPractice";
import EffectTitlePractice from "./components/EffectTitlePractice";

function App() {
  return (
    <PageContainer>
      <Header />
      {/* <EffectTimerPractice/> */}
      <EffectTitlePractice/>
      <Section title="Our Products">
        <ProductCatalogue/>
      </Section>
    </PageContainer>
  );
}

export default App;
