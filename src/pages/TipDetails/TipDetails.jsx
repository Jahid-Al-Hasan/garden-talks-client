import React, { useState } from "react";
import {
  MdOutlineTipsAndUpdates,
  MdEmail,
  MdCategory,
  MdLocalFlorist,
  MdThumbUp,
} from "react-icons/md";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import PageTitle from "../../utils/PageTitle.jsx";

const TipDetails = () => {
  const loadedTip = useLoaderData();
  const [tip, setTip] = useState(loadedTip);

  const handleLike = () => {
    fetch(
      `https://gardening-community-server-side.vercel.app/api/v1/tip/${tip._id}`,
      {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ like: true }),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            text: "Liked!",
            icon: "success",
          });
          setTip({ ...tip, likes: (tip.likes || 0) + 1 });
        } else {
          Swal.fire({
            text: "Something went wrong!",
            icon: "error",
          });
        }
      });
  };

  return (
    <div className="max-w-4xl mx-auto my-12 px-2 lg:px-0">
      <PageTitle title="Tip Details" />
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <MdOutlineTipsAndUpdates className="text-3xl text-primary" />
          <h1 className="text-2xl lg:text-4xl font-bold text-base-content">
            {tip?.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="badge badge-primary gap-2">{tip?.difficulty}</div>
          <div className="badge badge-info gap-2">
            <MdCategory />
            {tip?.category}
          </div>
          <div className="badge badge-secondary gap-2">
            <MdLocalFlorist />
            {tip?.plantType}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="card bg-base-200 shadow-md">
        <figure>
          <img
            src={tip?.imageUrl || null}
            alt={tip?.title}
            className=" w-full h-64 md:h-96 object-cover"
          />
        </figure>

        {/* Tip Details */}
        <div className="card-body">
          <div className="flex flex-wrap justify-between items-center mb-6">
            <h3 className="font-medium text-accent">{tip?.userName}</h3>

            <div className="flex items-center gap-2 text-yellow-500">
              <button
                onClick={() => handleLike()}
                className="btn btn-sm btn-primary gap-2 mr-4"
              >
                <MdThumbUp />
                Like This Tip
              </button>
              <MdThumbUp className="text-xl" />
              <span className="font-medium">{tip?.likes || 0} Likes</span>
            </div>
          </div>

          <div className="prose max-w-none text-base-content">
            <p className="whitespace-pre-line">{tip?.description}</p>
          </div>

          {/* Contact Info */}
          <div className="mt-8 pt-4 border-t border-base-300">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
              <MdEmail className="text-primary" />
              Contact the Gardener
            </h3>
            <a href={`mailto:${tip?.userEmail}`} className="link link-primary">
              {tip?.userEmail}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipDetails;
