import React from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useLoaderData } from "react-router";

const Banner = () => {
  const evnets = useLoaderData();

  const buttonStyle = {
    width: "40px",
    height: "40px",
    background: "rgba(255,255,255,0.3)",
    border: "none",
    borderRadius: "50%",
    color: "white",
    fontSize: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    backdropFilter: "blur(2px)",
    transition: "all 0.3s ease",
  };

  const properties = {
    prevArrow: (
      <button style={{ ...buttonStyle, marginLeft: "20px" }}>
        <FaChevronLeft />
      </button>
    ),
    nextArrow: (
      <button style={{ ...buttonStyle, marginRight: "20px" }}>
        <FaChevronRight />
      </button>
    ),
  };

  return (
    <div className="w-full max-h-[600px] overflow-hidden rounded-xl shadow-xl">
      <Slide
        autoplay
        infinite
        duration={5000}
        transitionDuration={800}
        arrows={true}
        indicators={true}
        {...properties}
      >
        {evnets.map((event) => (
          <div key={event?.id} className="each-slide-effect">
            <div
              className="h-[350px] md:h-[600px] bg-cover bg-center relative"
              style={{
                backgroundImage: `url(${event?.image})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 flex flex-col items-center justify-center pb-12 md:pb-20 text-center px-4">
                <div className="max-w-4xl">
                  <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg font-serif tracking-tight">
                    {event?.title}
                  </h2>
                  <p className="text-white text-lg md:text-xl lg:text-2xl mb-4 drop-shadow-md max-w-2xl mx-auto">
                    {event?.description}
                  </p>
                  <div className="text-white text-md md:text-lg mb-6">
                    {new Date(event?.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                    {event.location && (
                      <span> | {event.location.name || event.location}</span>
                    )}
                  </div>
                  <button className="btn btn-lg btn-primary rounded-full">
                    {event.category}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slide>
    </div>
  );
};

export default Banner;
