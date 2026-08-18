import React from "react";
import Hero from "@/components/ui/Hero";
import Intouch from "@/components/Contact/Intouch";
import Tele from "@/components/Contact/Tele";
import Faq from "@/components/Contact/Faq";
export default function Contact() {
  return (
    <div>
      <Hero img={"/contactcare.jpeg"} opacity={"bg-black/30"}>
        <h1 className="font-extrabold text-5xl">CONTACT US</h1>
      </Hero>
      <Intouch />
      <Tele/>
      <Faq/>
    </div>
  );
}
