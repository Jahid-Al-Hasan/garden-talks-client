import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { MdOutlineTipsAndUpdates } from "react-icons/md";
import { BsImageFill } from "react-icons/bs";
import { AiOutlineLike } from "react-icons/ai";
import PageTitle from "../../utils/PageTitle.jsx";

const BrowseTips = () => {
  const loadTips = useLoaderData();
  const [tips, setTips] = useState(loadTips);

  // const tips = useLoaderData();

  const handleFilter = (e) => {
    const value = e.target.value;

    if (value === "All") {
      setTips(loadTips);
    } else if (value === "Easy") {
      setTips(loadTips.filter((tip) => tip.difficulty === "easy"));
    } else if (value === "Medium") {
      setTips(loadTips.filter((tip) => tip.difficulty === "medium"));
    } else if (value === "Hard") {
      setTips(loadTips.filter((tip) => tip.difficulty === "hard"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-2 my-12 min-h-[calc(100vh-200px)]">
      <PageTitle title="Tips" />
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-base-content flex items-center justify-center gap-2">
          <MdOutlineTipsAndUpdates className="text-primary" />
          Gardening Tips
        </h2>
        <p className="text-base lg:text-lg text-base-content opacity-80 mt-2 max-w-2xl mx-auto">
          Explore practical gardening tips shared by our community.
        </p>
      </div>

      <div className="overflow-x-auto bg-base-200 p-4">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                {/* filter */}
                <select
                  onChange={(e) => handleFilter(e)}
                  defaultValue="All"
                  className="m-0 select w-24"
                >
                  <option disabled>Difficulty Level</option>
                  <option value="All">All</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </th>
              <th>Tip</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Likes</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {tips &&
              tips.map((tip, index) => {
                return (
                  <tr key={tip._id}>
                    <th>{index + 1}</th>
                    <td>
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12">
                          {tip.imageUrl ? (
                            <img
                              className="h-12 w-12 rounded-md object-cover"
                              src={tip?.imageUrl}
                              alt="tip title"
                            />
                          ) : (
                            <div className="h-12 w-12 rounded-md bg-gray-200 flex items-center justify-center">
                              <BsImageFill className="text-gray-400" />
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-md font-medium">
                            {tip?.title}
                          </div>
                          <span className="badge border-white badge-xs truncate">
                            {tip?.userName}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-primary badge-sm truncate">
                        {tip?.category}
                      </span>
                    </td>
                    <td>
                      <span className="">{tip?.difficulty}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2 text-secondary">
                        <AiOutlineLike />
                        <span>{tip?.likes || 0}</span>
                      </div>
                    </td>
                    <td>
                      <Link to={`/tip-details/${tip._id}`}>
                        <button
                          className={` flex items-center cursor-pointer text-primary`}
                        >
                          <FaEye className="mr-1" />
                          View
                        </button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrowseTips;
