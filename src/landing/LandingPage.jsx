import React, { useEffect, useState } from 'react'
import imageSrc from '../assets/profile.png'
import { motion, AnimatePresence } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { FaLinkedin, FaGithub, FaFileAlt } from 'react-icons/fa';

const links = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed--abdeldaym/', icon: <FaLinkedin />  },
  { name: 'GitHub', href: 'https://github.com/ahmedelpopown', icon: <FaGithub />  },
  { name: 'CV', href: '../assets/Ahmed-Abdel-Dayem.pdf', icon: <FaFileAlt />  ,type: 'cv'  },
];
const LandingPage = () => {
    const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  window.addEventListener('scroll', handleScroll);

  return () => window.removeEventListener('scroll', handleScroll);
}, []);
 
 
  return (
 
      <section className="relative flex flex-col items-center justify-between w-full h-screen px-8 overflow-hidden md:flex-row md:px-20">
 

        {/* النصوص على الشمال */}
        <motion.div
          className="z-10 flex flex-col justify-center max-w-lg space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-bold">
            <Typewriter words={["Hi, I'm Ahmed"]} loop={false} cursor cursorStyle="_" typeSpeed={80} />
          </h1>
          <p className="text-xl">
            I build modern web applications using React, Laravel, and more.
          </p>

       <div className="flex flex-col justify-center gap-4 mt-10 md:flex-row">
      {links.map(link => (
    <a
  key={link.name}
  href={link.href}
  target='_blank'
  // download={link.type === "cv"}
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-4 py-2 font-medium text-gray-800 transition-colors bg-gray-100 rounded-lg shadow-md dark:bg-gray-800 dark:text-gray-100 hover:bg-blue-500 hover:text-white"
>
  {link.icon}
  <span>{link.name}</span>
</a>
      ))}
    </div>
        </motion.div>

        {/* الصورة على اليمين */}
        <div className="relative flex justify-center items-center w-full md:w-1/2 h-96 md:h-[400px] mt-10 md:mt-0">
          {/* دواير متدرجة وحركة Pulse + Rotate + Hover */}
          <motion.div
            className="absolute grid grid-cols-5 gap-4"
            animate={{ rotate: [0, 5, 0], scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%)`,
              zIndex: 0,
            }}
          >
           
          </motion.div>

          {/* الصورة الشخصية */}
       <motion.img
  src={imageSrc}
  alt="Profile"
  className="z-10 rounded-full shadow-2xl w-72 h-84"
  style={{ transform: `translateY(${scrollY * 0.3}px)` }}
/>
        </div>
      </section>
  )
}

export default LandingPage
/**
 * 
 * 
 * <><>
 */