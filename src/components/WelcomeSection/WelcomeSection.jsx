import React from "react";
import { FaSeedling, FaUsers, FaLeaf, FaChartLine } from "react-icons/fa";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";

const WelcomeSection = () => {
  return (
    <section className="bg-base-100 py-16 border-b border-base-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Content */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-4 rounded-full text-white shadow-lg animate-bounce">
              <FaSeedling size={32} />
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-base-content mb-4">
            <Typewriter
              cursor="true"
              loop="true"
              words={["Welcome to the World's Largest Gardening Community"]}
            />
          </h1>
          <p className="text-base lg:text-lg text-base-content opacity-80 max-w-3xl mx-auto mb-8">
            A vibrant community for garden lovers of all levels. Share tips, get
            inspired, and grow together — whether you're planting your first
            seed or cultivating a lush backyard haven.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/browse-tips"
              className="btn btn-primary text-white px-6 py-3"
            >
              Explore Gardening Tips
            </Link>
            <Link to="/register" className="btn btn-outline px-6 py-3">
              Join Our Community
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="text-center p-6 bg-base-200 rounded-lg">
            <div className="flex justify-center text-primary mb-3">
              <FaUsers size={24} />
            </div>
            <h3 className="text-xl font-bold text-base-content">250K+</h3>
            <p className="text-base-content opacity-70">Gardeners</p>
          </div>

          <div className="text-center p-6 bg-base-200 rounded-lg">
            <div className="flex justify-center text-primary mb-3">
              <FaLeaf size={24} />
            </div>
            <h3 className="text-xl font-bold text-base-content">10K+</h3>
            <p className="text-base-content opacity-70">Plant Varieties</p>
          </div>

          <div className="text-center p-6 bg-base-200 rounded-lg">
            <div className="flex justify-center text-primary mb-3">
              <FaSeedling size={24} />
            </div>
            <h3 className="text-xl font-bold text-base-content">50K+</h3>
            <p className="text-base-content opacity-70">Gardening Tips</p>
          </div>

          <div className="text-center p-6 bg-base-200 rounded-lg">
            <div className="flex justify-center text-primary mb-3">
              <FaChartLine size={24} />
            </div>
            <h3 className="text-xl font-bold text-base-content">100+</h3>
            <p className="text-base-content opacity-70">Countries</p>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <blockquote className="text-xl italic text-base-content opacity-90 mb-4">
            "This community transformed my tiny balcony into a thriving green
            space. The knowledge and support here is unparalleled!"
          </blockquote>
          <p className="text-base-content opacity-70">
            - Sarah K., Urban Gardener
          </p>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
