import React, { useEffect, useState } from 'react'
import devImage from '../assets/developer.png'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

const roles = ['Frontend (React)', 'Backend (Java Spring Boot)', 'Full-stack Intern Ready']

export default function Hero() {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')

  useEffect(() => {
    let mounted = true
    let timeout
    if (text.length < roles[i].length) {
      timeout = setTimeout(() => {
        if (mounted) setText(roles[i].slice(0, text.length + 1))
      }, 70)
    } else {
      timeout = setTimeout(() => {
        if (mounted) {
          setText('')
          setI((i + 1) % roles.length)
        }
      }, 1600)
    }
    return () => {
      mounted = false
      clearTimeout(timeout)
    }
  }, [text, i])

  return (
    
    <section  id="hero"
  className="pt-20 md:pt-24">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left Column */}
        <div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-gray-100">
            Hi — I’m Venu Gopal
          </h1>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-lg leading-relaxed">
            Aspiring full-stack developer passionate about building clean and efficient web applications. Strong problem-solving skills with a solid foundation in Data Structures & Algorithms. Eager to contribute to challenging projects and grow in a collaborative tech environment
          </p>
          <p className="mt-4 text-indigo-600 font-medium h-6 transition-colors duration-300">{text}</p>

          {/* Buttons */}
          <div className="mt-6 flex gap-3">
            <a
              href="#projects"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors duration-300"
            >
              See projects
            </a>
            <a
              href="https://drive.google.com/drive/folders/1daEioAak8thf0BlsGMAOdEBI_qiPERJQ?usp=drive_link"
              download
              className="px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-md text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              Download resume
            </a>
          </div>

          {/* Profile Links */}
          <div className="mt-6 flex gap-4 text-2xl">
            <a
              href="https://github.com/VenuGopalPattem1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/venu-gopal-pattem-74576a286/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:venuv8605@gmail.com"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://leetcode.com/u/venuv8605/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300"
            >
              <SiLeetcode />
            </a>
          </div>
        </div>

        {/* Right Column: Developer Illustration */}
        <div className="flex justify-center">
          <img
            src={devImage}
            alt="Developer illustration"
            className="w-full max-w-md animate-fadeIn"
          />
        </div>
      </div>
    </section>
  )
}
