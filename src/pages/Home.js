import React from "react";
import Hero from "../components/Hero";
import Specials from "../components/Specials";
import Reviews from "../components/Reviews";
import Backstory from "../components/Backstory";

function Home() {
  return (
    <>
      <Hero />
      <Specials />
      <Reviews />
      <Backstory />
    </>
  );
}

export default Home;
