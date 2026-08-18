import React from "react";
import Shortbio from "../../components/Home/Shortbio";
import Hero from "@/components/ui/Hero";
import Offer from "@/components/Home/offer";
import Mission from "@/components/Home/Mission";
import Users from "@/components/Home/Users";
import Provide from "@/components/Home/Provide";

export default function Home() {
  return (
    <div>
      <Hero img="/shortbio.jpeg" opacity={"bg-black/80"}>
        <h1 className="font-bold text-green-600/50 text-6xl flex flex-col items-center leading-tight tracking-wide ">
          Book Healthcare Appointments
          <span className="text-white "> With Ease </span>
        </h1>
        <p className="text-2xl flex flex-col items-center">
          Connecting you with the right healthcare professionals
          <span> quickly and convinently</span>
        </p>
        <div className="flex justify-center mt-10">
          <button className="text-white font-bold bg-green-600/50 w-50 h-15 rounded-xl transition-all duration-500  hover:scale-x-120 hover:ring-2 ring-green-400">
            Book An Appointment
          </button>
        </div>
      </Hero>
      <Shortbio />
      <Offer />
      <Mission/>
      <Users/>
      <Provide/>
    </div>
  );
}
