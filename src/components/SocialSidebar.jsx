import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaCode } from "react-icons/fa";

const SocialSidebar = () => {
  const links = [
    {
      id: 1,
      icon: <FaGithub size={20} />,
      href: "https://github.com/yourusername",
      label: "GitHub",
    },
    {
      id: 2,
      icon: <FaLinkedin size={20} />,
      href: "https://linkedin.com/in/yourusername",
      label: "LinkedIn",
    },
    {
      id: 3,
      icon: <FaTwitter size={20} />,
      href: "https://twitter.com/yourusername",
      label: "Twitter",
    },
    {
      id: 4,
      icon: <FaCode size={20} />,
      href: "https://leetcode.com/yourusername",
      label: "LeetCode",
    },
  ];

  return (
    <div className="hidden lg:flex flex-col fixed top-1/3 left-4 z-50 space-y-3">
      {links.map(({ id, icon, href, label }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-all"
        >
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-full shadow-md p-2 hover:scale-110 transform transition">
            {icon}
            <span className="opacity-0 group-hover:opacity-100 transition-all text-sm font-medium whitespace-nowrap">
              {label}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
};

export default SocialSidebar;
