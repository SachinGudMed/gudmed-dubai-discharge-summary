import ComplianceSection from "./components/ComplianceSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import IntegrationSection from "./components/IntegrationSection";
import OutputSection from "./components/OutputSection";
import ProblemSection from "./components/ProblemSection";
import ROISection from "./components/ROISection";
import StepsSection from "./components/StepsSection";

function App() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <StepsSection/>
      <OutputSection/>
      <ComplianceSection />
      <ROISection />
      <IntegrationSection />
      <CTASection />
      <Footer />
    </>
  );
}

export default App;