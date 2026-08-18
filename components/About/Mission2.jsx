import React from 'react'

const Mission2 = () => {
  return (
     <div className="min-h-screen flex gap-15 py-10 pl-20 pr-10 ">
      <div className=" grid grid-cols-2 w-150 gap-3">
        <img className="   rounded-md" src="/hands1.jpg" alt="h1" />
        <img className="mt-5   rounded-md" src="/hands2.jpg" alt="h2" />
        <img className="  rounded-md" src="/hands3.jpg" alt="h3" />
        <img className="mt-5   rounded-md"  src="/hands4.jpg" alt="h4" />
      </div>
      <div className="pt-35 w-130">
        <h1 className="text-5xl font-medium">OUR MISSION</h1>
        <h2 className="text-4xl text-green-800 font-medium mt-5"> CareKonect: Connecting You to Better Health</h2>
        <p className="mt-5 text-xl">  At CareKonect, our mission is to simplify and enhance healthcare access for everyone. We strive to connect patients with healthcare providers through a seamless, user-friendly platform, ensuring timely and efficient appointment scheduling, prescription management, and secure access to health records. Our commitment is to empower individuals to take control of their health with ease and confidence, fostering a healthier and more connected community.</p>
      </div>
    </div>
  )
}

export default Mission2
