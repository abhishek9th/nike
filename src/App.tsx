import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ContentSection from './components/ContentSection';
import Sneaker3D from './components/Sneaker3D';
import Footer from './components/Footer';
import IntroScreen from './components/IntroScreen';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <IntroScreen onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      <Hero />

      <ContentSection
        id="origin"
        heading="The Beginning of a Revolution"
        text="Nike was founded in 1964 by Bill Bowerman and Phil Knight with a vision to bring innovation and performance to athletes around the world. What started as a small operation distributing running shoes grew into a global symbol of sport, determination, and inspiration. The iconic Swoosh represents movement, speed, and the relentless pursuit of greatness."
        direction="right"
      />

      <ContentSection
        id="air-jordan"
        heading="The Rise of Air Jordan"
        text="Introduced in 1984 in collaboration with Michael Jordan, the Air Jordan line transformed basketball culture and sneaker design forever. More than footwear, Jordans became a global symbol of style, performance, and street culture. Each release blends cutting-edge technology with bold design and storytelling."
        direction="left"
      />

      <ContentSection
        id="innovation"
        heading="Engineered for Performance"
        text="Nike continuously pushes the boundaries of sports technology with innovations like Air cushioning, Flyknit construction, and lightweight performance materials. Every product is designed to enhance movement, comfort, and efficiency for athletes at every level."
        direction="right"
      >
        <Sneaker3D />
      </ContentSection>

      <ContentSection
        id="sustainability"
        heading="Move to Zero"
        text="Nike's sustainability initiative focuses on reducing carbon emissions and waste. Through recycled materials, eco-friendly manufacturing, and circular design, Nike is working toward a future with zero carbon and zero waste."
        direction="left"
      />

      <ContentSection
        id="unique"
        heading="More Than a Brand"
        text="Nike stands at the intersection of sport, culture, and innovation. Its influence extends beyond performance into fashion, music, and global youth culture. The brand's mission is simple yet powerful: to bring inspiration and innovation to every athlete in the world."
        direction="right"
      />

      <Footer />
    </div>
  );
}

export default App;
