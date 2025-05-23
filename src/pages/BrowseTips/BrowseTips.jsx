import React, { useContext } from "react";
import { FaHeart, FaEye, FaUser } from "react-icons/fa";
import { ThemeContext } from "../../provider/ThemeContext";
import { useLoaderData } from "react-router";

const BrowseTips = () => {
  const { theme } = useContext(ThemeContext);
  const tips = useLoaderData();

  const handleViewDetails = (tipId) => {
    console.log("Viewing tip:", tipId);
    // In a real app, navigate to tip details page
    // navigate(`/tips/${tipId}`);
  };

  const handleLike = (tipId, e) => {
    e.stopPropagation();
    console.log("Liked tip:", tipId);
    // In a real app, update likes in database
  };

  return (
    <div className="p-4 min-h-screen my-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Gardening Tips</h1>
        <p className=" mb-6 opacity-60">
          Discover tips shared by our community
        </p>

        {/* Desktop Table */}
        <div
          className={`hidden md:block ${
            theme === "light" ? "bg-white" : "bg-gray-400"
          } rounded-lg shadow overflow-hidden`}
        >
          <table className="w-full">
            <thead
              className={`${theme === "light" ? "bg-base-200" : "bg-gray-600"}`}
            >
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Tip
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Likes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-50">
              {tips.map((tip) => (
                <tr
                  key={tip._id}
                  className="hover:bg-gray-50"
                  onClick={() => handleViewDetails(tip._id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12">
                        {tip.imageUrl ? (
                          <img
                            className="h-12 w-12 rounded-md object-cover"
                            src={tip.imageUrl}
                            alt="tip title"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-md bg-gray-200 flex items-center justify-center">
                            <FaUser className="text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-md font-medium text-black">
                          {tip.title}
                        </div>
                        <div className="text-sm text-black opacity-50">
                          by {tip.userName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {tip.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={(e) => handleLike(tip._id, e)}
                      className={`${
                        theme === "light" ? "text-gray-500" : "text-gray-800"
                      } flex items-center gap-2`}
                    >
                      <FaHeart className="mr-1" />
                      <span>{tip?.likes || "0"}</span>
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(tip._id);
                      }}
                      className={`${
                        theme === "light" ? "text-primary" : "text-black"
                      } flex items-center cursor-pointer`}
                    >
                      <FaEye className="mr-1" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className=" md:hidden space-y-4 ">
          {tips.map((tip) => (
            <div
              key={tip._id}
              className={`${
                theme === "light" ? "bg-white" : "bg-gray-600"
              } rounded-lg shadow p-4`}
              onClick={() => handleViewDetails(tip._id)}
            >
              <div className="flex items-start">
                {tip.imageUrl ? (
                  <img
                    className="h-16 w-16 rounded-md object-cover mr-4"
                    src={tip.imageUrl}
                    alt="tips title"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-md bg-gray-200 flex items-center justify-center mr-4">
                    <FaUser className="text-gray-100 text-xl" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-medium">{tip.title}</h3>
                  <p className="text-sm opacity-60 mb-2">by {tip.userName}</p>
                  <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-base-300 opacity-50 mb-2">
                    {tip.category}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLike(tip._id, e);
                  }}
                  className="flex items-center  text-green-500"
                >
                  <FaHeart className="mr-1" />
                  <span>{tip?.likes || "0"}</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewDetails(tip._id);
                  }}
                  className="flex items-center btn btn-outline btn-xs"
                >
                  <FaEye className="mr-1" />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrowseTips;
