import React from "react";

const Team = () => {
  const teams = [
    {
      img: "/user1.jpg",
      Name: "Ukaegbu Chibuzo",
      position: "CEO",
      bio: "Chibuzo leads the company with the vision to make healthcare accessible",
    },
    {
      img: "/fgirl.jpg",
      Name: " Ukaegbu Heritage",
      position: "CEO",
      bio: " Heritage heads our tech team, ensuring our platform is cutting edge",
    },
    {
      img: "/fgirl.jpg",
      Name: "Hart Rejoice",
      position: "CEO",
      bio: "Rejoice overseas operations to ensure smooth functioning",
    },
    {
      img: "/user2.jpg",
      Name: "NWANKWO IFEANYI OGBONNAYA",
      position: "CEO",
      bio: "IFEANYI overseas the documentation of this site",
    },
  ];
  return (
    <section className="min-h-screen p-15">
      <h1 className="text-4xl font-bold text-center">MEET THE TEAM</h1>
      <h2 className="text-xl text-center">Get to know the dedicated professionals behind carekonect</h2>
      <div className="flex gap-9   ">
        {teams.map((n, idx) => {
          return (
            <div key={idx}>
              <div className="bg-white shadow-2xl h-95 p-5 w-65">
                <img className="w-35" src={n.img} alt="" />
                <h1 className="font-bold text-lg mt-5">NAME:{n.Name}</h1>
                <h2 className="text-lg font-bold mt-3">POSITION:{n.position}</h2>
                <p className="text-lg text-gray-900 mt-2">BIO:{n.bio}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Team;
