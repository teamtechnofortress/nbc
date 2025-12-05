
import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Sectors from '../components/Sectors';
import VisionMission from '../components/VisionMission';
import Portfolio from '../components/Portfolio';
import Vision2030 from '../components/Vision2030';
import CallToAction from '../components/CallToAction';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Sectors />
      <VisionMission />
      <Portfolio />
      <Vision2030 />
      <CallToAction />
    </>
  );
};

export default Home;
