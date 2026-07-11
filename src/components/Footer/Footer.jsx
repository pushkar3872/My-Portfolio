import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode, SiCodeforces, SiCodechef, SiGeeksforgeeks, SiMedium } from "react-icons/si";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">Pushkar Takale</h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {[
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/pushkar-takale-a78644288/" },
            { icon: <FaGithub />, link: "https://github.com/pushkar3872" },
            { icon: <SiLeetcode />, link: "https://leetcode.com/u/push_3872/" },
            { icon: <SiCodeforces />, link: "https://codeforces.com/profile/pt_tp_3872" },
            { icon: <SiCodechef />, link: "https://www.codechef.com/users/push_3872" },
            { icon: <SiGeeksforgeeks />, link: "https://www.geeksforgeeks.org/profile/push3872" },
            { icon: <SiMedium />, link: "https://medium.com/@taklepushkar3872" },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Pushkar Takale. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;