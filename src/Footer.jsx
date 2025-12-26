import React from 'react'
import { FaGithub, FaLinkedin, FaFilePdf} from 'react-icons/fa'

const Footer = () => {
  return (
   <footer className="flex flex-col items-center justify-between px-8 py-6 text-gray-800 bg-gray-200 dark:bg-gray-900 dark:text-gray-200 md:flex-row">
        <p>© 2025 Ahmed. All Rights Reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer" className="transition hover:text-gray-500"><FaGithub /></a>
          <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-500"><FaLinkedin /></a>
          <a href="/yourCV.pdf" target="_blank" rel="noopener noreferrer" className="transition hover:text-red-500"><FaFilePdf /></a>
        </div>
      </footer>
  )
}

export default Footer
