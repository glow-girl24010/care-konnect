import React from 'react'
import { RiHealthBookLine } from "react-icons/ri";
import { BsPersonWorkspace } from "react-icons/bs";
import { BsPersonSquare } from "react-icons/bs";
import { MdOutlinePersonPin } from "react-icons/md";

const Provide = () => {
    const prove=[
        {icon: <BsPersonWorkspace />, head: "TELEMEDICINE", par: "CareKonect: Consult doctors, get prescriptions, and access advice from home." },
        {icon: <MdOutlinePersonPin />, head: "APPOINTMENT SCHEDULE", par: "CareKonect simplifies healthcare appointments, offering quick booking, real-time slots and instant confirmations." },
        {icon: <RiHealthBookLine />, head: "PRESCRIPTION MANAGEMENT", par: "CareKonect: Digital prescription management for easy tracking and refils" },
        {icon: <BsPersonSquare />, head: "HEALTH RECORDS", par: "CareKonect: Securely manage, access, and share your health records." },
    ]
  return (
    <section className='h-180 w-full p-10'>
      <h1 className='text-5xl font-bold text-center dark:text-black'>WE PROVIDE</h1>
      <div className='grid grid-cols-2 gap-25 absolute mx-70 my-26 '>
        {prove.map((n,idx)=>{
            return(
              <div key={idx}>
                <div className='bg-white shadow-2xl h-50 w-80  gap-4 flex flex-col p-8 justify-center items-center text-center dark:bg-black dark:text-white '>
                    <div className='relative z-50 -mt-35   '>
                   <p className=' items-center text-3xl  w-15 flex justify-center h-15 p-2 rounded-full bg-green-200 text-green-900'>{n.icon}</p> 
                   </div>
                   <h1 className='text-center text-lg'>{n.head}</h1>
                   <p>{n.par}</p>
                </div>

              </div>  
            )
        })}
      </div>
    </section>
  )
}

export default Provide
