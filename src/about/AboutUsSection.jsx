// AboutUsSection.jsx
import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import WaveSvg from '../svg/WaveSvg'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import clsx from 'clsx'
import image from "../assets/image.jpg"
gsap.registerPlugin(ScrollTrigger)

const AboutUsSection = () => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)

  // Clip-path + parallax للصورة
  useEffect(() => {
    if (!imageRef.current) return

    gsap.fromTo(
      imageRef.current,
      {
        clipPath:
          'polygon(40% 0%, 100% 0%, 100% 65%, 65% 100%, 0% 100%, 0% 35%)',
        y: 60,
      },
      {
        clipPath:
          'polygon(25% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)',
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )
  }, [])

  // ظهور السكشن نفسه
  useEffect(() => {
    if (!sectionRef.current) return

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className={clsx(
        'relative min-h-screen w-full overflow-hidden',
        'flex flex-col md:flex-row items-center justify-center',
        'bg-gradient-to-r opacity-10 ',
        'text-white px-8 md:px-16'
      )}
    >
      {/* SVG خلفي */}
      <WaveSvg className="absolute top-0 left-0 w-full pointer-events-none opacity-20" />

      {/* النص */}
      <motion.div
        className="relative z-10 mb-10 md:w-1/2 md:mb-0"
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="mb-6 text-5xl font-bold leading-tight">
          About <span className="text-cyan-400">Us</span>
        </h2>
        <p className="max-w-xl text-xl leading-relaxed text-black dark:text-white/90">
Junior Backend Developer with a Bachelor’s degree in Business Information Systems. Skilled in Laravel, MySQL, 
SQL, OOP, SOLID, REST APIs, basic System Design, and Design Patterns.
Built real-world systems including e-commerce, management, and booking platforms.
Have working knowledge of React for frontend integration 
        </p>
      </motion.div>

      {/* الصورة */}
      <motion.div
        className="relative z-10 flex justify-center w-full md:w-1/2"
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="relative w-[80%] md:w-[70%] h-[500px]">
          <img
            ref={imageRef}
            src={image}
            alt="About us"
            className="object-cover w-full h-full shadow-2xl rounded-2xl"
            style={{
              clipPath:
                'polygon(25% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)',
            }}
          />
        </div>

        {/* عنصر ديكوري بسيط */}
        <motion.div
          className="absolute w-40 h-40 -bottom-10 -right-10 opacity-30"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        >
          <WaveSvg />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default AboutUsSection
