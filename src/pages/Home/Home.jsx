import React from "react";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";
import LearningHub from "../../components/LearningHub/LearningHub";
import TopTrendingTips from "../../components/TopTrendingTips/TopTrendingTips";
import WelcomeSection from "../../components/WelcomeSection/WelcomeSection";
import PageTitle from "../../utils/PageTitle.jsx";

const Home = () => {
  return (
    <div>
      <PageTitle title="Home" />
      <Banner />
      <section className="space-y-32 my-32 max-w-7xl mx-auto">
        <WelcomeSection />
        <TopTrendingTips />
        <FeaturedGardeners />
        <LearningHub />
      </section>
    </div>
  );
};

export default Home;
