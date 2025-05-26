import React, { useEffect, useState } from "react";
import { FaLeaf } from "react-icons/fa";

const FeaturedGardeners = () => {
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    fetch(
      "https://gardening-community-server-side.vercel.app/api/v1/activeGardeners"
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load active gardeners");
        }
        return res.json();
      })
      .then((data) => setGardeners(data))
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="text-center space-y-3 p-2 lg:p-0">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-base-content flex items-center justify-center gap-2">
          <FaLeaf className="text-primary" />
          Featured Gardeners
        </h2>
        <p className="text-base md:text-lg text-base-content opacity-80 mt-2 max-w-2xl mx-auto">
          Meet our thriving community of green thumbs! These passionate
          gardeners share their expertise, favorite plants, and proven tips to
          help your garden flourish.
        </p>
      </div>

      <div className="carousel w-full space-x-4">
        {gardeners.map((gardener) => (
          <div
            key={gardener?.id}
            id={gardener?.id}
            className="carousel-item w-sm bg-base-200 min-h-[580px] flex flex-col overflow-hidden"
          >
            <img
              src={gardener.image}
              alt={gardener.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4 flex flex-col flex-1">
              <div className="flex flex-col flex-1">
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

                <p className="mt-3 text-sm opacity-60 flex-1">
                  {gardener.bio || <span className="invisible">No bio</span>}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex w-full justify-center gap-2 py-2">
        {gardeners.map((gardener, index) => (
          <a
            key={gardener?.id}
            href={`#${gardener?.id}`}
            className="btn btn-xs"
          >
            {index + 1}
          </a>
        ))}
      </div>
    </div>
  );
};

export default FeaturedGardeners;
