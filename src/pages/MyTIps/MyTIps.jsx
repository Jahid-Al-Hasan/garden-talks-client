import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthContext";
import { FaUser } from "react-icons/fa";
import { AiOutlineEdit } from "react-icons/ai";
import { MdDeleteForever } from "react-icons/md";
import Swal from "sweetalert2";

const MyTIps = () => {
  const [myTips, setMyTips] = useState([]);
  const { user } = useContext(AuthContext);
  const [updatePage, setUpdatePage] = useState(false);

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
        fetch(`http://localhost:3001/api/v1/tips/deleteById?id=${id}`, {
          method: "DELETE",
        })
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
    fetch(`http://localhost:3001/api/v1/tips/my-tips?email=${user?.email}`)
      .then((res) => res.json())
      .then((data) => setMyTips(data));
    // console.log("useEffect updataed");
  }, [user?.email, updatePage]);

  return (
    <div className="max-w-7xl mx-auto my-12 min-h-[calc(100vh-200px)]">
      <h1 className="text-2xl font-bold mb-2 my-4">My Tips</h1>
      {/* my tips table */}
      <div className="overflow-x-auto bg-base-200 p-4">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Tip</th>
              <th>Category</th>
              <th>Likes</th>
              <th>Availability</th>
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
                            <FaUser className="text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-md font-medium">{tip?.title}</div>
                        <div className="text-sm opacity-50">
                          by {tip?.userName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary">{tip?.category}</span>
                  </td>
                  <td>
                    <span className="ml-3">{tip?.likes || 0}</span>
                  </td>
                  <td>
                    <span className="ml-3">{tip?.availability}</span>
                  </td>
                  <td>
                    <AiOutlineEdit
                      size={24}
                      className="text-primary cursor-pointer ml-2"
                    />
                  </td>
                  <th>
                    <MdDeleteForever
                      onClick={() => handleDelete(tip?._id)}
                      size={24}
                      className="cursor-pointer text-secondary ml-3"
                    />
                  </th>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTIps;
