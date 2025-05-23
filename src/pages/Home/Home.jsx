import React from "react";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";

const Home = () => {
  return (
    <div className="space-y-12">
      <Banner />
      <section className="space-y-12 max-w-7xl mx-auto">
        <FeaturedGardeners />
      </section>
    </div>
  );
};

export default Home;
