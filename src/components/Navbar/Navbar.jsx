import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../provider/AuthContext";
import Swal from "sweetalert2";
import { ThemeContext } from "../../provider/ThemeContext";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import { Tooltip } from "react-tooltip";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const { theme, setTheme } = useContext(ThemeContext);
  const [showLogout, setShowLogout] = useState(false);
  // console.log(user);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/explore-gardeners">Explore Gardeners</NavLink>
      </li>
      <li>
        <NavLink to="/browse-tips">Browse Tips</NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/share-tips">Share a Garden Tip</NavLink>
          </li>
          <li>
            <NavLink to="/my-tips">My Tips</NavLink>
          </li>
        </>
      )}
    </>
  );

  const handleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire({
          title: "Logout successfully",
          icon: "success",
          draggable: true,
        });
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden p-1 pr-0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link to="/" className="flex items-center space-x-2">
            <svg
              className="w-44 h-auto"
              viewBox="0 0 220 50"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
            >
              {/* <!-- Leaf Icon --> */}
              <g transform="translate(0,5)">
                <path
                  d="M25 0 C15 10, 10 20, 25 45 C40 20, 35 10, 25 0 Z"
                  fill="#34A853"
                />
                <path
                  d="M25 0 C28 15, 30 25, 25 45"
                  stroke="#1E5128"
                  strokeWidth="2"
                />
              </g>

              {/* <!-- Brand Text --> */}
              <text
                x="55"
                y="35"
                fontFamily="Verdana, sans-serif"
                fontSize="26"
                fill={`${theme === "light" ? "#1E5128" : "#7FC790"}`}
                fontWeight="bold"
              >
                Garden-Talks
              </text>
            </svg>
          </Link>
        </div>

        <div className="navbar-end flex gap-4 right-4">
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>
          {user ? (
            <>
              <div
                className="avatar avatar-online dropdown"
                data-tooltip-id="my-tooltip-inline"
                // data-tooltip-delay-hide={500}
                // data-tooltip-delay-show={500}
                data-tooltip-content={user?.displayName}
              >
                <div
                  tabIndex={1}
                  onClick={() => setShowLogout(!showLogout)}
                  className="w-7 rounded-full border-2 border-blue-700"
                >
                  <img
                    src={
                      user.photoURL !== null
                        ? user?.photoURL
                        : "https://i.ibb.co/Y7J7ZRCq/icons8-user-100-2.png"
                    }
                  />
                </div>
                <ul
                  tabIndex={1}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-8 text-accent shadow"
                >
                  <Link
                    to="/"
                    className="btn btn-sm"
                    onClick={() => handleLogout()}
                  >
                    Logout
                  </Link>
                </ul>
              </div>
              <Tooltip
                id="my-tooltip-inline"
                place="left"
                style={{
                  backgroundColor: "white",
                  color: "green",
                  zIndex: "40",
                }}
              ></Tooltip>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}

          {/* theme controller */}
          <div
            onClick={() => handleTheme()}
            className={`rounded-full border-2 border-accent bg-base-300`}
          >
            {theme === "light" ? (
              <MdLightMode size={32} className="text-primary mr-5 p-0.5" />
            ) : (
              <MdDarkMode size={32} className="text-accent ml-5" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
