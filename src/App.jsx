import HeroSection from "./components/HeroSection";
import LetterSection from "./components/LetterSection";
import GallerySection from "./components/GallerySection";
import StatsSection from "./components/StatsSection";
import AwardSection from "./components/AwardSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <HeroSection />
      <LetterSection />
      <GallerySection />
      <StatsSection />
      <AwardSection />
      <Footer />
    </div>
  );
}

export default App;
