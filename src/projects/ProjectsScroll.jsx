
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import image1 from "../assets/forntend1.png"
import ProjectCard from "./ProjectCard";
 
gsap.registerPlugin(ScrollTrigger);

const ProjectsScroll = () => {

     const projects = [
  {
    title: "E-Commerce Platform",
    description: "Fullstack Laravel + React shop",
    image: image1,
    links: { live: "https://example.com", github: "https://github.com/..." },
  },
  {
    title: "Dashboard System",
    description: "Admin dashboard with analytics",
    image: "/projects/dashboard.jpg",
    links: { live: "#", github: "#" },
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React",
    image: image1,
    links: { live: "#", github: "#" },
  },
];

 const projects2 = [
  {
    id:1,
    title: "E-Commerce Platform",
    description: "Fullstack Laravel + React shop",
    image: image1,
    type: "backend",
    links: { live: "https://example.com", github: "https://github.com/..." },
  },
  {
    id:2,
    title: "Dashboard System",
    description: "Admin dashboard with analytics",
    image: image1,
    type: "frontend",
    links: { live: "#", github: "#" },
  },
  {
    id:3,
    title: "Portfolio Website",
    description: "Personal portfolio built with React",
    image: image1,
    type: "shared",
    links: { live: "#", github: "#" },
  },
  {
    id:4,
    title: "E-Commerce Platform",
    description: "Fullstack Laravel + React shop",
    image: image1,
    type: "backend",
    links: { live: "https://example.com", github: "https://github.com/..." },
  },
  {
    id:5,
    title: "Dashboard System",
    description: "Admin dashboard with analytics",
    image: image1,
    type: "frontend",
    links: { live: "#", github: "#" },
  },
  {
    id:6,
    title: "Portfolio Website",
    description: "Personal portfolio built with React",
    image: image1,
    type: "shared",
    links: { live: "#", github: "#" },
  },
];


   const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all" ? projects2 : projects2.filter((p) => p.type === filter);

  const buttons = [
    { label: "All", value: "all" },
    { label: "Frontend", value: "frontend" },
    { label: "Backend", value: "backend" },
    { label: "Shared", value: "shared" },
  ];

  const containerRef = useRef(null);

  // parallax للخلفية
  useEffect(() => {
    const ctx = gsap.context(() => {
      projects.forEach((_, i) => {
        gsap.to(`#project-${i} .bg-parallax`, {
          y: -100, // تتحرك أبطأ من المحتوى
          ease: "none",
          scrollTrigger: {
            trigger: `#project-${i}`,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

 

  return (
 <>
    <section ref={containerRef} className="relative min-h-screen text-white ">
      {projects.map((project, i) => (
        <div
          id={`project-${i}`}
          key={i}
          className="relative flex items-center min-h-screen px-20"
        >
          {/* background */}
          <div
            className="absolute inset-0 bg-cover bg-center  bg-parallax z-[-1]"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${project.image})`,
              filter: "blur(4px)",
              transition: "opacity 0.7s ease, filter 0.7s ease",
            }}
          />
          <div className="absolute inset-0 z-0 bg-black/30" />

          {/* content */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="mb-4 text-5xl font-bold">{project.title}</h2>
            <p className="mb-6 text-lg opacity-80">{project.description}</p>
            <div className="flex gap-4">
              <a href={project.links.live} className="underline">Live</a>
              <a href={project.links.github} className="underline">GitHub</a>
            </div>
          </motion.div>
        </div>
      ))}
      
    </section>
    <section className="relative min-h-screen px-8 py-16 overflow-hidden text-white">
      {/* Abstract Polygon Overlay */}
      <div className="absolute inset-0 z-[-2] opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 100,0 50,100" fill="gray" opacity="0.05" />
          <polygon points="0,50 100,50 50,150" fill="gray" opacity="0.05" />
          <polygon points="50,0 150,0 100,100" fill="gray" opacity="0.05" />
        </svg>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-[-1]" />

      <h2 className="relative z-10 mb-8 text-4xl font-bold">Other Projects</h2>

      {/* Filter Buttons */}
      <div className="relative z-10 flex gap-4 mb-10">
        {buttons.map((btn) => (
          <button
            key={btn.value}
            onClick={() => setFilter(btn.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === btn.value
                ? "bg-blue-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
 </>
  );
};

export default ProjectsScroll;
