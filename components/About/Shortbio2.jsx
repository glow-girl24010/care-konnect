import React from "react";

const Shortbio2 = () => {
  return (
    <div className="p-10 items-center flex gap-10">
      <div className="">
        {" "}
        <img
          className="w-200 min-h-screen object-cover rounded-xl "
          src="/nurse img.jpg"
          alt="nurse img"
        />
      </div>
      <div className=" flex justify-between py-5 pl-3">
        <div className=" text-xl ">
          <h1 className="font-extrabold text-3xl mt-20">ABOUT US</h1>
          <p className="mt-5 text-2xl">
            CareKonect simplifies health management with <br /> personalized
            advice, tailored recommendations, and 24/7 <br /> support for
            booking appointments and answering health <br /> questions. Enjoy a
            seamless, proactive, and secure <br /> healthcare experience with
            CareKonect.
          </p>
       
        </div>
      </div>
    </div>
  );
};

export default Shortbio2;
