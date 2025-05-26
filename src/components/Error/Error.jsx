import React from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from "react-router";

const Error = () => {
  return (
    <>
      <Navbar />
      <section className="min-h-screen flex justify-center items-center ">
        <div class="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
          <div class="mx-auto max-w-screen-sm text-center">
            <h1 class="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-secondary">
              404
            </h1>
            <p class="mb-4 text-3xl tracking-tight font-bold  md:text-4xl">
              Something's missing.
            </p>
            <p class="mb-4 text-lg opacity-70">
              Sorry, we can't find that page. You'll find lots to explore on the
              home page.{" "}
            </p>
            <Link to="/" class="btn btn-primary">
              Back to Homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Error;
