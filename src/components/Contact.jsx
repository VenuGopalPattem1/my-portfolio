import React, { useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Contact() {
  const formRef = useRef();

  const handleDisabledSubmit = (e) => {
    e.preventDefault();
    alert("Form submission is disabled for now 😊");
  };

  return (
    <section
      id="contact"
      className="min-h-[70vh] flex flex-col md:flex-row items-center justify-center gap-16 md:gap-20 px-6 md:px-16 pt-16 pb-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-500"
    >
      {/* LEFT SIDE: Profile Links */}
      <div className="w-full md:w-1/2 space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">Let’s Connect</h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
          I’m always open to discussing new opportunities, creative ideas, or collaborations.
          Feel free to reach out — I’d love to connect and talk about tech, problem-solving,
          or project development.
        </p>

        <div className="space-y-4 text-lg">
          <a
            href="mailto:venuv8605@gmail.com"
            className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <FaEnvelope className="text-2xl text-indigo-600 dark:text-indigo-400" />
            venuv8605@gmail.com
          </a>
          <a
            href="https://github.com/VenuGopalPattem1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <FaGithub className="text-2xl text-indigo-600 dark:text-indigo-400" />
            github.com/VenuGopal
          </a>
          <a
            href="https://www.linkedin.com/in/venu-gopal-pattem-74576a286/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <FaLinkedin className="text-2xl text-indigo-600 dark:text-indigo-400" />
            linkedin.com/in/venu-gopal
          </a>
          <a
            href="https://leetcode.com/u/venuv8605/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <SiLeetcode className="text-2xl text-indigo-600 dark:text-indigo-400" />
            leetcode.com/u/venugopal
          </a>
        </div>
      </div>

      {/* RIGHT SIDE: Contact Form */}
      <div className="w-full md:w-1/2">
        <form
          ref={formRef}
          onSubmit={handleDisabledSubmit}
          className="flex flex-col gap-4 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg dark:shadow-xl transition-colors duration-500"
        >
          <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
            Send me a message
          </h3>
          <input
            name="from_name"
            placeholder="Your Name"
            required
            disabled
            className="p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 cursor-not-allowed"
          />
          <input
            name="reply_to"
            placeholder="Email"
            type="email"
            required
            disabled
            className="p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 cursor-not-allowed"
          />
          <textarea
            name="message"
            placeholder="Your message..."
            rows="5"
            required
            disabled
            className="p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 cursor-not-allowed"
          />

          <button
            type="submit"
            disabled
            className="px-5 py-2 bg-indigo-600 text-white rounded-md opacity-70 cursor-not-allowed"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
