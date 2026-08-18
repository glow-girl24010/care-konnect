import React from "react";
import { useNavigate } from "react-router-dom";

const Shortbio = () => {
  const navigate = useNavigate();
  const handleLearnMore = () => {
    navigate("/about");
  };
  return (
    <section className="p-10 items-center ">
      <div className="w-30 flex gap-5 ">
        <img src="/img1x.png" alt="logo1" />
        <img src="/img2x.png" alt="logo2" />
        <img src="/img3x.png" alt="logo3" />
        <img src="/img4x.png" alt="logo4" />
        <img src="img5x.png" alt="logo5" />
        <img src="img6x.png" alt="logo6" />
        <img src="img7x.png" alt="logo7" />
        <img src="img8x.png" alt="logo8" />
      </div>
      <div className=" flex justify-between py-5 pl-3">
        <div className=" text-xl ">
          <h1 className="font-extrabold text-3xl mt-20">ABOUT US</h1>
          <p className="mt-5">
            CareKonect simplifies health management with <br /> personalized
            advice, tailored recommendations, and 24/7 <br /> support for
            booking appointments and answering health <br /> questions. Enjoy a
            seamless, proactive, and secure <br /> healthcare experience with
            CareKonect.
          </p>
          <button
            onClick={handleLearnMore}
            className="w-55 h-20 border-2 bg-green-800/95 text-white p-5 text-center mt-5 font-bold rounded-xl transition-transform duration-300 hover:scale-y-75 "
          >
            Learn More
          </button>
        </div>
        <div className="">
          {" "}
          <img
            className="w-150 min-h-screen object-cover rounded-xl "
            src="/nurse img.jpg"
            alt="nurse img"
          />
        </div>
      </div>
    </section>
  );
};

export default Shortbio;
