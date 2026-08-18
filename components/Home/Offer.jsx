import React from "react";
import { RiHandHeartFill } from "react-icons/ri";
import { MdOutlinePersonalInjury } from "react-icons/md";
import { FaRegCalendarCheck } from "react-icons/fa";
import { Key } from "lucide-react";

const offer = () => {
  const offers = [
    {
      icon: <RiHandHeartFill />,
      heading: "",
      info: "Search for and book a doctor's appointment,either in-clinic, or a teleconsultation",
    },
    {
      icon: <MdOutlinePersonalInjury />,
      heading: "VERIFIED PATIENTS REVIEWS",
      info: "Doctor ratings are from patients who booked and visited the doctor through CareKonect",
    },
    {
      icon: <FaRegCalendarCheck />,
      heading: "YOUR BOOKING IS CONFIRMED",
      info: "Your booking is automatically confirmed, as the doctor specifies his working hours and is notified of the booking details",
    },
  ];
  return (
    <section className="  min-h-screen  w-full justify-center  border border-black bg-linear-to-b from-green-700/75 via-[#42A96E] to-green-900 px-20   py-25  ">
      <h1 className=" text-3xl font-extrabold text-center text-black">
        WHAT WE OFFER
      </h1>
      <div className="flex gap-10 mt-10">
        {offers.map((n, idx) => {
          return (
            <div key={idx}>
              <div className="  text-black bg-white border   shadow-2xl items-center w-90 h-60 mt-20 rounded-xl p-5 mx-auto dark:bg-white  ">
                <div className="w-10 text-2xl h-10 rounded-full  bg-green-200 text-green-900 text-center flex justify-center items-center mt-5">
                  {n.icon}
                </div>
                <h1 className="text-xl font-bold mt-3">{n.heading}</h1>
                <p className="font-bold text-md mt-3">{n.info}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default offer;
