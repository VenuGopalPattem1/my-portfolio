import React from "react";
import expenses from "../assets/expense.png"
const projects = [
  {
    title: "E-Commerce Application",
    github: "https://github.com/VenuGopalPattem1/E-Commerce-Backend",
    stack: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Data JPA",
      "JWT",
      "MySQL",
      "React",
    ],
    summary: [
      "Built an e-commerce platform with Spring Boot microservices and React, including product management and JWT authentication.",
      "Implemented API Gateway and Eureka for scalable microservice architecture.",
    ],
    image:
      "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/268674813/original/76b646398ff2f3c384c4a4a0cd87fe6f07620a1c/do-ui-ux-design-mobile-app-ui-design-or-web-ui-design.jpg",
  },
  {
    title: "Smart Expense Tracker",
    github: "https://github.com/VenuGopalPattem1/Smart-Expensive-Tracker",
    stack: ["Java", "Spring Boot", "Data JPA", "REST", "React"],
    summary: [
      "Developed a full-stack expense tracker using React and Spring Boot.",
      "Integrated JWT-based authentication and responsive UI for seamless use.",
    ],
    image:
      expenses,
  },
  {
    title: "YouTube Clone",
    github: "https://github.com/VenuGopalPattem1/Youtube-React",
    stack: ["React", "Redux", "Axios", "Bootstrap", "YouTube API"],
    summary: [
      "Built a YouTube-like interface with Redux Toolkit and live comment features.",
      "Added debounced search and optimized API calls for performance.",
    ],
    image:
"https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/001/707/392/datas/original.png"  },
  {
    title: "Insurance System",
    github: "https://github.com/VenuGopalPattem1/PolicyPal-Insurance-SpringBoot-Backend",
    stack: ["Java", "Spring Boot", "Microservices", "React", "PDF Generation"],
    summary: [
      "Engineered modular insurance services with multithreading for PDF reports.",
      "Developed admin module for managing plans and eligibility processing.",
    ],
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/c2dfc9166216275.Y3JvcCwxNjE2LDEyNjQsMCww.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="card p-6 rounded-xl shadow-md dark:shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800"
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-40 object-cover rounded-md mb-3"
              loading="lazy"
            />

            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {p.title}
            </h3>

            <div className="flex flex-wrap gap-1 mb-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 border rounded text-xs text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                >
                  {s}
                </span>
              ))}
            </div>

            <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1 mb-2">
              {p.summary.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>

            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 dark:text-indigo-400 text-sm hover:underline transition-colors duration-300"
            >
              View on GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
