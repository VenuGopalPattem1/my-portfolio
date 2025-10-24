import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-12 ">
      <div className="card p-8 md:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-md dark:shadow-lg transition-colors duration-500">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">About Me</h2>
        <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
          I am a motivated full-stack developer with hands-on experience in React.js, Redux, and Spring Boot microservices, passionate about building scalable and efficient applications. I have a strong foundation in Data Structures and Algorithms (DSA), which helps me solve complex problems and write optimized, clean code.
          </p>
          <p>
As a fresher, I am eager to learn, grow, and contribute to impactful projects while collaborating with experienced teams. I enjoy tackling challenges, continuously upgrading my skills, and delivering user-focused solutions that make a difference.
        </p>

        {/* <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Badge name="React" />
          <Badge name="Java" />
          <Badge name="Spring Boot" />
          <Badge name="MySQL" />
          <Badge name="REST APIs" />
          <Badge name="Git" />
          <Badge name="Docker" />
          <Badge name="DSA" />
        </div> */}
      </div>
    </section>
  )
}

function Badge({ name }) {
  return (
    <div className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-xs md:text-sm text-gray-800 dark:text-gray-100 font-medium border dark:border-gray-600 text-center transition-colors duration-500">
      {name}
    </div>
  )
}
