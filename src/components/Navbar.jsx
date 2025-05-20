import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <li>
        <Link to="/ ">Home</Link>
      </li>
      <li>
        <Link to="/explore-gardeners">Explore Gardeners</Link>
      </li>
      <li>
        <Link to="/browse-tips">Browse Tips</Link>
      </li>
      <li>
        <Link to="/share-tips">Share a Garden Tip</Link>
      </li>
      <li>
        <Link to="/my-tips">My Tips</Link>
      </li>
      <li>
        <Link to="/login" className="btn">
          Login
        </Link>
      </li>
    </>
  );
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
          <Link to="/" class="flex items-center space-x-2">
            <svg
              class="w-44 h-auto"
              viewBox="0 0 180 50"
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
                  stroke-width="2"
                />
              </g>

              {/* <!-- Brand Text --> */}
              <text
                x="60"
                y="35"
                font-family="Verdana, sans-serif"
                font-size="26"
                fill="#1E5128"
                font-weight="bold"
              >
                Verdania
              </text>
            </svg>
          </Link>
        </div>

        <div className="navbar-end flex gap-4 right-4">
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>

          {/* theme controller */}
          <label className="toggle text-base-content">
            <input
              type="checkbox"
              value="coffee"
              className="theme-controller"
            />

            <svg
              aria-label="sun"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2"></path>
                <path d="M12 20v2"></path>
                <path d="m4.93 4.93 1.41 1.41"></path>
                <path d="m17.66 17.66 1.41 1.41"></path>
                <path d="M2 12h2"></path>
                <path d="M20 12h2"></path>
                <path d="m6.34 17.66-1.41 1.41"></path>
                <path d="m19.07 4.93-1.41 1.41"></path>
              </g>
            </svg>

            <svg
              aria-label="moon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
              </g>
            </svg>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
