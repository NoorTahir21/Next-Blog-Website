import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const MeetOurTeam = () => {
  const teamMembers = [
    {
      name: "John Smith",
      role: "CEO",
      image: "assets/images/team-1.png",
      socials: [
        { icon: <FaFacebookF />, link: "#" },
        { icon: <FaTwitter />, link: "#" },
        { icon: <FaLinkedinIn />, link: "#" },
      ],
    },
    {
      name: "Simon Adams",
      role: "CTO",
      image: "assets/images/team-2.jpg",
      socials: [
        { icon: <FaFacebookF />, link: "#" },
        { icon: <FaTwitter />, link: "#" },
        { icon: <FaLinkedinIn />, link: "#" },
      ],
    },
    {
      name: "Paul Jones",
      role: "Design Lead",
      image: "assets/images/team-3.jpg",
      socials: [
        { icon: <FaFacebookF />, link: "#" },
        { icon: <FaTwitter />, link: "#" },
        { icon: <FaLinkedinIn />, link: "#" },
      ],
    },
    {
      name: "Sara Hardin",
      role: "Project Manager",
      image: "assets/images/team-1.png",
      socials: [
        { icon: <FaFacebookF />, link: "#" },
        { icon: <FaTwitter />, link: "#" },
        { icon: <FaLinkedinIn />, link: "#" },
      ],
    },
  ];

  return (
    <section className="bg-[#F9FAFB] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1300px] mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Meet our team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Image wrapper with hover effect */}
              <div className="relative group w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden mb-4 shadow-lg">
                {/* Image */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4D4DFF] via-[#a94dff] to-[#FF4D4D] opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>

                {/* Social Icons */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                  {member.socials.map((social, i) => (
                    <a
                      key={i}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-[#4D4DFF] p-2 rounded-full hover:bg-gray-100 transition"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                {member.name}
              </h3>
              <p className="text-sm sm:text-base text-gray-500">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurTeam;
