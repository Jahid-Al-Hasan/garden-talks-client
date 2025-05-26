import React, { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
import { SlLike } from "react-icons/sl";
import { Link } from "react-router";

const TopTrendingTips = () => {
  const [topTrendingTips, setTopTrendingTips] = useState([]);

  useEffect(() => {
    fetch(
      "https://gardening-community-server-side.vercel.app/api/v1/tips/topTrending"
    )
      .then((res) => res.json())
      .then((data) => setTopTrendingTips(data));
  }, []);

  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-base-content mb-2 flex items-center justify-center gap-4">
            <MdOutlineTipsAndUpdates className="text-3xl text-primary" />
            Top Trending Gardening Tips
          </h2>
          <p className="text-base md:text-lg text-base-content opacity-80 max-w-2xl mx-auto">
            Discover the most liked gardening tips from our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topTrendingTips.map((tip) => (
            <div
              key={tip._id}
              className="bg-base-100 shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
            >
              <img
                src={tip?.imageUrl || null}
                alt={tip?.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex-grow flex flex-col">
                <span className="text-xs md:text-sm text-primary mb-2 uppercase font-semibold tracking-wide">
                  {tip?.category}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-base-content mb-3">
                  {tip?.title}
                </h3>
                <p className="text-sm md:text-base-content opacity-70 mb-4 line-clamp-3">
                  {tip?.description}
                </p>
                <div className="mt-auto flex justify-between items-center">
                  <Link to={`/tip-details/${tip._id}`}>
                    <button className="btn btn-primary btn-sm flex items-center gap-2">
                      <FaEye /> See More
                    </button>
                  </Link>
                  <div className="text-blue-500 flex items-center gap-2">
                    <SlLike className=" " /> <span>{tip?.likes || "0"}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopTrendingTips;
