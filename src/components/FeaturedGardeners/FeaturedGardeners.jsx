import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../provider/ThemeContext";
import { FaLeaf } from "react-icons/fa";

const FeaturedGardeners = () => {
  const { theme } = useContext(ThemeContext);
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/v1/activeGardeners")
      .then((res) => res.json())
      .then((data) => setGardeners(data));
  }, []);

  return (
    <div className="text-center space-y-3">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-base-content flex items-center justify-center gap-2">
          <FaLeaf className="text-primary" />
          Featured Gardeners
        </h2>
        <p className="text-lg text-base-content opacity-80 mt-2 max-w-2xl mx-auto">
          Meet our thriving community of green thumbs! These passionate
          gardeners share their expertise, favorite plants, and proven tips to
          help your garden flourish.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gardeners.map((gardener) => (
          <div
            key={gardener.id}
            className={`bg-base-200 ${
              theme === "light" && "bg-white"
            } rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col`}
          >
            <img
              src={gardener.image}
              alt={gardener.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-bold">{gardener.name}</h2>
                  <span className="bg-base-100 text-green-500 text-xs px-2 py-1 rounded-full">
                    {gardener.status}
                  </span>
                </div>
                <p className="text-gray-500 mt-1">
                  {gardener.age} years • {gardener.gender}
                </p>

                <div className="mt-3 space-y-1">
                  <p className="text-sm">
                    <span className="font-semibold">Experience:</span>{" "}
                    {gardener.experience} years
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Location:</span>{" "}
                    {gardener.location}
                  </p>
                  <p className="text-sm">
                    <span className="font-semibold">Tips Shared:</span>{" "}
                    {gardener.totalSharedTips}
                  </p>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold">Specialties:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {gardener.specialties.map((skill) => (
                      <span
                        key={skill}
                        className="bg-gray-200 text-gray-500 text-xs px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm opacity-60">{gardener.bio}</p>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div className="flex items-center">
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1 text-sm">{gardener.rating}</span>
                </div>
                <button className="btn btn-primary btn-sm rounded-full">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedGardeners;
