import React from "react";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";
import LearningHub from "../../components/LearningHub/LearningHub";

const Home = () => {
  return (
    <div>
      <Banner />
      <section className="space-y-32 my-32 max-w-7xl mx-auto">
        <FeaturedGardeners />
        <LearningHub />
      </section>
    </div>
  );
};

export default Home;
