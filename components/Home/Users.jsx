import React from "react";

const Users = () => {
  const users = [
    {
      comment:
        "CareKonect made booking my doctor's appointment so easy and stress free. I found the perfect specialist in minutes",
      img: "/user1.jpg",
      name: "John Doe",
      title: "HR Manager",
    },
    {
      comment:
        "Using CareKonect has streamlined my appointment scheduling process, allowing me to focus more on patient care",
      img: "user2.jpg",
      name: "Dr. John M",
      title: "General Practitioner",
    },
    {
      comment:
        "Thanks to CareKonect, I no longer have to wait on hold to schedule my visits. It's a game changer for managing my healthcare",
      img: "user3.jpg",
      name: "Michael B.",
      title: "HR Manager",
    },
  ];
  return (
    <div className="bg-gray-200 h-120 p-10 mx-10">
      <h1 className="font-extrabold text-4xl text-center">WHAT OUR USERS SAY</h1>
      <div className=" flex gap-10 mt-10 shadow-2xl">
        {users.map((r, idx) => {
          return (
            <div key={idx}>
              <div className=' bg-white p-5 rounded-lg h-65 relative after:content-[""] after:absolute after:w-7.5 after:left-15 after:top-53 after:h-20 after:bg-white after:rotate-65 '>
              <p className="text-xl ">{r.comment}</p>
              <div className=" flex gap-3 mt-4">
              <img className="w-15" src={r.img} alt="" />
              <div>
              <p className="text-green-600">{r.name}</p>
              <p className="text-xl" >{r.title}</p>
              </div>
              </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Users;
