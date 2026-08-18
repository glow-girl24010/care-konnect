import React from "react";

const Hero = ({ img, children, opacity }) => {
  return (
    <section className="min-h-screen relative ">
      <img
        src={img}
        alt="Hero image"
        className="h-full absolute inset-0  w-full object-cover "
      />
      <div className={` absolute inset-0 ${opacity}  `} />
      <div className="relative z-50 flex flex-col gap-4 justify-center items-center min-h-screen text-white">
        <div className="text-white ">{children}</div>
      </div>
    </section>
  );
};

export default Hero;
