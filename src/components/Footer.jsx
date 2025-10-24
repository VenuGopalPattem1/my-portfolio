import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

export default function Footer() {
  return (
    <footer className="py-8 border-t border-gray-300 dark:border-gray-600 transition-colors duration-500 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-6 md:px-0">
        {/* Left side: copyright */}
        <div className="text-sm text-gray-700 dark:text-gray-300 text-center sm:text-left">
          &copy; {new Date().getFullYear()} Venu Gopal. All rights reserved.
        </div>

        {/* Right side: social icons */}
        <div className="flex gap-4 items-center justify-center">
          <a
            href="https://github.com/VenuGopalPattem1"
            target="_blank"
            rel="noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 text-xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/venu-gopal-pattem-74576a286/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 text-xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:venuv8605@gmail.com"
            className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 text-xl"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://leetcode.com/u/venuv8605/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 text-xl"
          >
            <SiLeetcode />
          </a>
        </div>
      </div>
    </footer>
  )
}
