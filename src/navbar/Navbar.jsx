import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = ({ darkMode, setDarkMode }) => {
useEffect(() => {
  const stored = localStorage.getItem('darkMode') === 'true';
  setDarkMode(stored);
}, []);

useEffect(() => {
  const html = document.documentElement;
  if (darkMode) html.classList.add('dark');
  else html.classList.remove('dark');
  localStorage.setItem('darkMode', darkMode);
}, [darkMode]);

  const menuItems = ["home", 'About', 'Projects',"skills", 'Contact']
const [open, setOpen]=useState(false)
  return (
    <nav className="fixed top-0 z-50 flex justify-center py-4 mt-10 bg-white rounded-full shadow-lg left-[30%] w-max backdrop-blur-md dark:bg-gray-900/20">
      {/* Navbar container محدد العرض على النص فقط */}
      <div className="flex items-center justify-between w-auto gap-8 px-6 md:px-10">
        {/* Logo */}
        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-black to-purple-500">
          Ahmed
        </div>

        {/* Desktop Menu */}
        <ul className="items-center hidden gap-8 md:flex">
          {menuItems.map(item => (
            <li key={item} className="relative group">
              <a
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-gray-800 transition-colors duration-300 dark:text-gray-200 hover:text-blue-500"
              >
                {item}
              </a>
              {/* Glow underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
            </li>
          ))}
          <li>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 transition rounded "
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button onClick={() => setOpen(!open)} className="text-2xl text-gray-800 dark:text-gray-200">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="absolute flex flex-col gap-4 p-6 transform -translate-x-1/2 bg-white rounded-md shadow-lg top-full left-1/2 dark:bg-gray-900 md:hidden">
          {menuItems.map(item => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="block text-lg font-medium text-gray-800 transition dark:text-gray-200 hover:text-blue-500"
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-full px-4 py-2 transition bg-gray-200 rounded dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar
