import React from "react";

export default function Timeline() {
  const experience = [
    {
      title: "Web Developer Intern",
      place: "Brain O Vision",
      duration: "July 2023 – Sep 2023",
      desc: [
        "Developed a responsive, interactive login page with validation using HTML, CSS, JavaScript, and Bootstrap, improving user authentication.",
        "Engineered custom data validation and error handling, reducing form submission errors by 20%.",
        "Collaborated with backend developers to integrate RESTful APIs for seamless front-end and back-end communication.",
      ],
    },
  ];

  const education = [
    {
      title: "Master of Computer Applications",
      place: "Jagans Institute Of Management And Computers",
      duration: "Nov 2024 – Present",
      grade: "8.10 / 10",
    },
    {
      title: "Bachelor of Computer Applications",
      place: "Anam Sanjeeva Reddy Degree College",
      duration: "Nov 2021 – June 2024",
      grade: "9.10 / 10",
    },
    {
      title: "MPC (10+2)",
      place: "Nethaji Jr College",
      duration: "June 2019 – May 2021",
      grade: "8.88 / 10",
    },
    {
      title: "10th Standard",
      place: "GBKR ZP High School",
      duration: "June 2018 – April 2019",
      grade: "884 / 1000",
    },
  ];

  return (
    <section id="timeline" className=" py-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Experience & Education
      </h2>

      <div className="relative border-l-2 border-gray-300 dark:border-gray-700 ml-6 space-y-10">
        {/* EXPERIENCE */}
        <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 ml-4">
          Experience
        </h3>
        {experience.map((exp, idx) => (
          <div key={idx} className="relative pl-8">
            <div className="absolute -left-[10px] top-2 w-4 h-4 bg-indigo-500 rounded-full border-2 border-white dark:border-gray-900"></div>
            <div className="p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {exp.title}
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">{exp.place}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{exp.duration}</p>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 mt-2 space-y-1">
                {exp.desc.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {/* EDUCATION */}
        <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 ml-4 mt-6">
          Education
        </h3>
        {education.map((edu, idx) => (
          <div key={idx} className="relative pl-8">
            <div className="absolute -left-[10px] top-2 w-4 h-4 bg-indigo-500 rounded-full border-2 border-white dark:border-gray-900"></div>
            <div className="p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {edu.title}
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">{edu.place}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {edu.duration} • <span className="font-medium">{edu.grade}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
