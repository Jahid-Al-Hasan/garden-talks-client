import React, { useEffect, useState } from "react";
import { FaBook, FaLeaf, FaVideo } from "react-icons/fa";

const LearningHub = () => {
  const [beginnerGuides, setBeginnerGuides] = useState([]);

  useEffect(() => {
    fetch(
      "https://gardening-community-server-side.vercel.app/api/v1/learning-hub"
    )
      .then((res) => res.json())
      .then((data) => setBeginnerGuides(data));
  }, []);

  return (
    <section className="py-12 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-base-content mb-2 flex items-center justify-center">
            <FaBook className="mr-3 text-primary" />
            Gardening 101 Learning Hub
          </h2>
          <p className="text-base md:text-lg text-base-content opacity-80 max-w-2xl mx-auto">
            Beginner-friendly guides to help you start your gardening journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {beginnerGuides.map((guide) => (
            <div
              key={guide.id}
              className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col"
            >
              <div className="card-body flex-grow">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-full bg-base-200 mr-4">
                    <FaLeaf className="text-green-500" />
                  </div>
                  <span className="badge badge-ghost">{guide.type}</span>
                </div>
                <h3 className="card-title text-base-content">{guide.title}</h3>
                <p className="text-base-content opacity-70 mb-4">
                  {guide.description}
                </p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-sm text-base-content opacity-50">
                    {guide.duration}
                  </span>
                  <button className="btn btn-sm btn-primary gap-2">
                    {guide.type === "video" ? (
                      <>
                        <FaVideo /> Watch
                      </>
                    ) : (
                      <>
                        <FaBook /> Read
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn btn-primary gap-2">
            <FaBook />
            View All Learning Resources
          </button>
        </div>
      </div>
    </section>
  );
};

export default LearningHub;
