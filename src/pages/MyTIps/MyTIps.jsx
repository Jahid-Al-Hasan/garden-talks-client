import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthContext";
import { AiOutlineEdit } from "react-icons/ai";
import { MdDeleteForever, MdOutlineTipsAndUpdates } from "react-icons/md";
import Swal from "sweetalert2";
import { BsImageFill } from "react-icons/bs";
import { Link } from "react-router";
import { FaEye } from "react-icons/fa";
import PageTitle from "../../utils/PageTitle.jsx";

const MyTIps = () => {
  const [myTips, setMyTips] = useState([]);
  const { user } = useContext(AuthContext);
  const [updatePage, setUpdatePage] = useState(false);
  const [selectedTip, setSelectedTip] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const updatedTip = Object.fromEntries(formData.entries());

    // console.log(tipData);
    fetch(
      `https://gardening-community-server-side.vercel.app/api/v1/tips/updateById?id=${selectedTip._id}`,
      {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(updatedTip),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        if (data.modifiedCount === 1) {
          document.getElementById("edit_tip_modal").close();
          setUpdatePage(!updatePage);
          Swal.fire({
            text: "Tip successfully updated",
            icon: "success",
            draggable: true,
          });
        } else if (data.acknowledged === true) {
          document.getElementById("edit_tip_modal").close();
          // setUpdatePage(!updatePage);
          Swal.fire({
            text: "You do not update anything",
            icon: "error",
          });
        } else {
          document.getElementById("edit_tip_modal").close();
          Swal.fire({
            text: "Something went wrong!",
            icon: "error",
          });
        }
      });
  };

  const handleDelete = (id) => {
    // console.log(id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://gardening-community-server-side.vercel.app/api/v1/tips/deleteById?id=${id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount === 1) {
              Swal.fire({
                text: "Tip deleted!",
                icon: "success",
              });
              setUpdatePage(!updatePage);
            } else {
              Swal.fire({
                text: "Something went wrong!",
                icon: "error",
              });
            }
          });
      }
    });
  };
  //   console.log("page updataed");

  useEffect(() => {
    fetch(
      `https://gardening-community-server-side.vercel.app/api/v1/tips/my-tips?email=${user?.email}`
    )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        setMyTips(data);
      });
    // console.log("useEffect updataed");
  }, [user?.email, updatePage]);

  return (
    <div className="max-w-7xl mx-auto p-2 my-12 min-h-[calc(100vh-200px)]">
      <PageTitle title="My Tips" />
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-base-content flex items-center justify-center gap-2">
          <MdOutlineTipsAndUpdates className="text-primary" />
          My Tips
        </h2>
        <p className="text-base md:text-lg text-base-content opacity-80 mt-2 max-w-2xl mx-auto px-4 lg:px-0">
          Discover practical gardening tips shared by you! Your contributions
          inspire and guide fellow gardeners in growing vibrant, healthy
          gardens.
        </p>
      </div>
      {/* my tips table */}
      {myTips.length !== 0 ? (
        <div className="overflow-x-auto bg-base-200 p-4">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Tip</th>
                <th>Visibility</th>
                <th>Likes</th>
                <th>Details</th>
                <th>edit</th>
                <th>delete</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {myTips.map((tip, index) => {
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
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`text-white badge ${
                          tip?.availability !== "public"
                            ? "badge-secondary"
                            : "badge-accent"
                        }`}
                      >
                        {tip?.availability}
                      </span>
                    </td>
                    <td>
                      <span className="ml-3">{tip?.likes || 0}</span>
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
                    <td>
                      <AiOutlineEdit
                        onClick={() => {
                          setSelectedTip(tip);
                          document.getElementById("edit_tip_modal").showModal();
                        }}
                        size={24}
                        className="text-accent cursor-pointer ml-2"
                      />
                    </td>
                    <th>
                      <MdDeleteForever
                        onClick={() => handleDelete(tip?._id)}
                        size={24}
                        className="cursor-pointer ml-3"
                      />
                    </th>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col gap-3 items-center justify-center text-lg text-accent font-semibold ">
          <h1>NO TIP FOUND!</h1>
          <Link to="/share-tips">
            <button className="btn btn-primary rounded-full">
              Share Your First Tip
            </button>
          </Link>
        </div>
      )}
      {/* modal */}
      <dialog
        id="edit_tip_modal"
        className="modal modal-bottom sm:modal-middle"
      >
        <div className="modal-box">
          <h3 className="font-bold text-lg">Update Tip</h3>
          {/* form */}
          <form
            onSubmit={handleSubmit}
            id="gardenTipForm"
            className="max-w-2xl mx-auto p-6 space-y-6"
          >
            {/* plant title */}
            <div>
              <label
                htmlFor="title"
                className={`block text-sm font-medium mb-1`}
              >
                Tip Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                className="input w-full"
                defaultValue={selectedTip?.title}
              />
            </div>
            {/* plant type */}
            <div>
              <label
                htmlFor="plantType"
                className={`block text-sm font-medium mb-1`}
              >
                Plant Type/Topic *
              </label>
              <input
                id="plantType"
                name="plantType"
                type="text"
                required
                className="w-full input"
                defaultValue={selectedTip?.plantType}
              />
            </div>
            {/* difficulty level */}
            <div>
              <label
                htmlFor="difficulty"
                className={`block text-sm font-medium mb-1`}
              >
                Difficulty Level *
              </label>
              <select
                id="difficulty"
                name="difficulty"
                required
                className="w-full select"
                defaultValue={selectedTip?.difficulty}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            {/* description */}
            <div>
              <label
                htmlFor="description"
                className={`block text-sm font-medium mb-1`}
              >
                Detailed Description *
              </label>
              <textarea
                id="description"
                name="description"
                // rows="6"
                required
                minLength="50"
                className="w-full textarea"
                defaultValue={selectedTip?.description}
              ></textarea>
            </div>
            {/* image url */}
            <div>
              <label
                htmlFor="imageUrl"
                className={`block text-sm font-medium mb-1`}
              >
                Image URL (Optional)
              </label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                className="w-full input"
                defaultValue={selectedTip?.imageUrl}
              />
            </div>
            {/* category */}
            <div>
              <label
                htmlFor="category"
                className={`block text-sm font-medium mb-1`}
              >
                Category *
              </label>
              <select
                id="category"
                name="category"
                required
                className="w-full select"
                defaultValue={selectedTip?.category}
              >
                <option value="Composting">Composting</option>
                <option value="Plant Care">Plant Care</option>
                <option value="Vertical Gardening">Vertical Gardening</option>
                <option value="Container Gardening">Container Gardening</option>
                <option value="Organic Pest Control">
                  Organic Pest Control
                </option>
                <option value="Soil Health">Soil Health</option>
              </select>
            </div>
            {/* availablity */}
            <div>
              <label
                htmlFor="availability"
                className={`block text-sm font-medium mb-1`}
              >
                Visibility *
              </label>
              <select
                id="availability"
                name="availability"
                required
                className="w-full select"
                defaultValue={selectedTip?.availability}
              >
                <option value="public">Public (Share with community)</option>
                <option value="hidden">Hidden (Only visible to you)</option>
              </select>
            </div>
            <div>
              <button type="submit" className="btn btn-primary">
                Save changes
              </button>
            </div>
          </form>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default MyTIps;
