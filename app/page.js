import ExploreByCategorySection from "./Components/Category";
import ContentSection from "./Components/ContentSection";
import HeroSection from "./Components/HeroSection";
import Location from "./Components/Location";

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <ExploreByCategorySection/>
      <ContentSection/>
      <Location/>
    </div>
  );
}
