import React from 'react'

export default function Navbar({ theme, setTheme }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md transition-colors duration-500">
  <div className="container flex items-center justify-between py-4 px-6">
    {/* Left side */}
    <div className="flex items-center gap-3">
      <div className="font-bold text-lg text-gray-900 dark:text-gray-100">Venu Gopal</div>
      <div className="text-sm text-gray-500 dark:text-gray-300 hidden sm:block">2026 Grad • Software Dev</div>
    </div>

    {/* Right side */}
    <nav className="flex items-center gap-6 text-base font-medium">
      <a
        href="#projects"
        className="text-gray-900 dark:text-gray-100 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300"
      >
        Projects
      </a>
      <a
        href="#contact"
        className="text-gray-900 dark:text-gray-100 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-300"
      >
        Contact
      </a>
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="px-3 py-1 border border-gray-400 dark:border-gray-600 rounded-md text-gray-900 dark:text-gray-100 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-600 transition-colors duration-300"
      >
        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  </div>
</header>

  )
}
