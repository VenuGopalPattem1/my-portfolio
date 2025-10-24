import React from 'react'
import { FaJava, FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaDatabase, FaGitAlt } from 'react-icons/fa'
import { SiSpringboot, SiMysql, SiPostman, SiSwagger, SiRedux, SiFormik, SiOracle } from 'react-icons/si'
import { AiOutlineConsoleSql } from 'react-icons/ai'

const techGroups = [
  {
    category: 'Frontend Technologies',
    techs: [
      { name: 'HTML', icon: <FaHtml5 /> },
      { name: 'CSS', icon: <FaCss3Alt /> },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'React.js', icon: <FaReact /> },
      { name: 'Bootstrap', icon: <FaBootstrap /> },
      { name: 'Axios', icon: '📡' },
      { name: 'Redux', icon: <SiRedux /> },
      { name: 'React Router DOM', icon: '🛣️' },
      { name: 'Formik', icon: <SiFormik /> },
      { name: 'Yup', icon: '📜' },
    ],
  },
  {
    category: 'Backend Technologies',
    techs: [
      { name: 'Java', icon: <FaJava /> },
      { name: 'Spring Boot', icon: <SiSpringboot /> },
      { name: 'Microservices', icon: '🔧' },
      { name: 'JWT', icon: '🔑' },
      { name: 'Data JPA', icon: '💾' },
      { name: 'REST APIs', icon: '🌐' },
      { name: 'Spring MVC', icon: <SiSpringboot /> },
      { name: 'Spring Security', icon: '🛡️' },
    ],
  },
  {
    category: 'Databases',
    techs: [
      { name: 'SQL', icon: <AiOutlineConsoleSql /> },
      { name: 'Oracle', icon: <SiOracle /> },
      { name: 'MySQL', icon: <SiMysql /> },
    ],
  },
  {
    category: 'Tools / DevOps',
    techs: [
      { name: 'Tomcat', icon: '🐱' },
      { name: 'Postman', icon: <SiPostman /> },
      { name: 'Swagger', icon: <SiSwagger /> },
      { name: 'Maven', icon: '⚙️' },
      { name: 'GitHub', icon: <FaGitAlt /> },
      { name: 'ELK Stack', icon: '📊' },
    ],
  },
  {
    category: 'IDEs',
    techs: [
      { name: 'Eclipse', icon: '☕' },
      { name: 'STS (Spring Tool Suite)', icon: <SiSpringboot /> },
      { name: 'VS Code', icon: '💻' },
    ],
  },
]

export default function TechStack() {
  return (
    <section id="tech" className="py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Tech Stack
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {techGroups.map((group) => (
          <div
            key={group.category}
            className="card p-6 rounded-xl shadow-md dark:shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800" 
                      //  transition-transform transform hover:-translate-y-2 hover:shadow-xl duration-300"
          >
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.techs.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-sm shadow-sm"
                >
                  <span className="text-lg">{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
