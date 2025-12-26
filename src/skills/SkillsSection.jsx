import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import * as Icons from "react-icons/fa";

/* ---------- SUB COMPONENTS ---------- */
const WaveBackground = () => (
  <div className="absolute inset-0 -z-10 opacity-20">
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="w-full h-full"
    >
      <path
        fill="#f3f4f6"
        d="M0,192L60,202.7C120,213,240,235,360,224C480,213,600,171,720,154.7C840,139,960,149,1080,165.3C1200,181,1320,203,1380,213.3L1440,224L1440,0L0,0Z"
      />
    </svg>
  </div>
);

const SkillProgress = ({ level }) => (
  <motion.div
    className="w-full h-2 overflow-hidden bg-gray-200 rounded-full dark:bg-gray-700"
    initial={{ width: 0 }}
    animate={{ width: `${level}%` }}
    transition={{ duration: 1.2, ease: "easeOut" }}
  >
    <div className="h-full bg-black rounded-full dark:bg-white" />
  </motion.div>
);

/* ---------- MAIN COMPONENT ---------- */
const SkillsSection = () => {
  const [filter, setFilter] = useState("all");
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const data = [
      { "id": 1, "title": "HTML", "type": "front", "level": 95, "icon": "FaHtml5" },
      { "id": 2, "title": "CSS", "type": "front", "level": 90, "icon": "FaCss3Alt" },
      { "id": 3, "title": "JavaScript", "type": "front", "level": 85, "icon": "FaJs" },
      { "id": 4, "title": "React", "type": "front", "level": 80, "icon": "FaReact" },
      { "id": 5, "title": "Tailwind CSS", "type": "front", "level": 85, "icon": "FaCss3Alt" },
      { "id": 6, "title": "Bootstrap", "type": "front", "level": 80, "icon": "FaBootstrap" },
      { "id": 7, "title": "Laravel", "type": "backend", "level": 85, "icon": "FaLaravel" },
      { "id": 8, "title": "Node.js", "type": "backend", "level": 75, "icon": "FaNodeJs" },
      { "id": 9, "title": "Express.js", "type": "backend", "level": 70, "icon": "FaNodeJs" },
      { "id": 10, "title": "PHP", "type": "backend", "level": 80, "icon": "FaPhp" },
      { "id": 11, "title": "MySQL", "type": "backend", "level": 80, "icon": "FaDatabase" },
      { "id": 12, "title": "MongoDB", "type": "backend", "level": 70, "icon": "FaDatabase" },
      { "id": 13, "title": "Git", "type": "tools", "level": 90, "icon": "FaGitAlt" },
      { "id": 14, "title": "Docker", "type": "tools", "level": 65, "icon": "FaDocker" },
      { "id": 15, "title": "VS Code", "type": "tools", "level": 95, "icon": "FaCode" },
      { "id": 16, "title": "NPM", "type": "tools", "level": 85, "icon": "FaNpm" },
      { "id": 17, "title": "Figma", "type": "tools", "level": 80, "icon": "FaFigma" },
      { "id": 18, "title": "Postman", "type": "tools", "level": 85, "icon": "FaServer" }
    ];

    setSkills(data.map(skill => ({ ...skill, icon: Icons[skill.icon] })));
  }, []);

  const filteredItems =
    filter === "all"
      ? skills
      : skills.filter(item => item.type === filter);

  return (
    <section className="relative px-4 py-32 overflow-hidden">
 <div className="">
         <WaveBackground />

      <div className="mb-16 text-center">
        <h2 className="mb-4 text-4xl font-bold">Skills</h2>
        <p className="text-gray-600 dark:text-gray-300">Technologies I actually use</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {["all", "front", "backend", "tools"].map(btn => (
          <motion.button
            key={btn}
            onClick={() => setFilter(btn)}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-1 text-sm rounded-lg border transition
              ${
                filter === btn
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-white text-black hover:bg-gray-100 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
              }`}
          >
            {btn.toUpperCase()}
          </motion.button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid max-w-5xl grid-cols-1 gap-4 mx-auto sm:grid-cols-2 md:grid-cols-6">
        {filteredItems.map(item => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 25px rgba(0,0,0,0.1)" }}
            className="relative flex flex-col items-center w-full gap-3 p-4 bg-white cursor-pointer group dark:bg-gray-800 rounded-xl"
          >
            <motion.div
              whileHover={{ rotate: 5 }}
              className="text-3xl text-gray-700 transition dark:text-gray-200"
            >
              <item.icon />
            </motion.div>

            <p className="text-sm font-semibold text-black dark:text-white">{item.title}</p>

            <span className="absolute bottom-full mb-1 px-2 py-0.5 text-xs rounded bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
              Level: {item.level}%
            </span>

            <SkillProgress level={item.level} />
          </motion.div>
        ))}
      </div>
 </div>
 
    </section>
  );
};

export default SkillsSection;
