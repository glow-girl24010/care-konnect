import React from "react";
import { BiLogoAdobe } from "react-icons/bi";
import { IoIosArrowDown } from "react-icons/io";
import { FaCircle } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <section className="h-80 w-full  bg-linear-to-b from-green-900/55 via-[#38cd78] to-green-800   p-10 text-white">
      <div className=" flex gap-40">
        <div className="flex flex-col gap-3">
          <p className="flex text-4xl text-green-900">Care <span className="text-green-700">K</span> <span className="text-xl text-green-800 mt-2"> <FaCircle className="text-xs ml-1" /> <FaHeart /></span> <span className="text-green-700">nect</span></p>
          <p>About</p>
          <p>Our Team</p>
          <p>Careers</p>
          <p>Press</p>
        </div>
        <div  className="flex flex-col gap-3">
          <h2>Search By</h2>
          <p>Specialty</p>
          <p>City</p>
          <p>Insurance</p>
          <p>Hospital</p>
          <p>Center</p>
        </div>
        <div  className="flex flex-col gap-3">
          <h2>Are You A Doctor?</h2>
          <p>Join CareKonnect</p>
        </div>
        <div  className="flex flex-col gap-3">
          <h2>Need Help?</h2>
          <p>Medical libary</p>
          <p>Contaut Us</p>
          <p>Term of Use</p>
          <p>Privacy Policy</p>
          <p>Doctor's Privacy Policy</p>
        </div>
      </div>
      <hr className="text-white mt-5" />

      <div className="flex gap-10 mt-3">
        <p className="flex">
          <BiLogoAdobe className="text-2xl" /> Adobe
        </p>
        <p> &copy 2024 Adobe Inc. All Rights Reserved</p>
        <p className="flex">
          English <IoIosArrowDown />
        </p>
        <p>Privacy</p>
        <p>Commuinty</p>
        <p>Do not tell or share my personal information</p>
      </div>
    </section>
  );
}
