import React from "react";
import Hero from "@/components/ui/Hero";
import Team from "@/components/About/Team";
import Shortbio2 from "@/components/About/Shortbio2";
import Offer2 from "@/components/About/Offer2";
import Mission2 from "@/components/About/Mission2";

export default function About() {
  return (
    <div>
      <Hero img={"/shortbio.jpeg"} opacity={"bg-black/50"}>
        <h1 className="font-extrabold text-5xl mr-200">ABOUT US</h1>
      </Hero>
      <Shortbio2/>
      <Offer2/>
      <Team/>
      <Mission2/>
    </div>
  );
}
