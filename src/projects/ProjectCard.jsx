import { motion, useMotionValue, useTransform } from "framer-motion";

const ProjectCard = ({ project }) => {
  // motion values للـ parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  return (
    <motion.div
      className="relative w-full overflow-hidden shadow-2xl cursor-pointer h-72 rounded-2xl"
      style={{ rotateX, rotateY }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = e.clientX - rect.left - rect.width / 2;
        const py = e.clientY - rect.top - rect.height / 2;
        x.set(px);
        y.set(py);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
    >
      {/* صورة المشروع */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover"
        style={{
          backgroundImage: `url(${project.image})`,
          filter: "brightness(0.6) blur(1px)",
        }}
      />

      {/* overlay عند hover */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center bg-black/60"
      >
        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-gray-300">{project.description}</p>
        <div className="flex gap-4 mt-4">
          {project.links?.live && (
            <a
              href={project.links.live}
              className="text-blue-400 transition-colors hover:text-blue-600"
            >
              Live
            </a>
          )}
          {project.links?.github && (
            <a
              href={project.links.github}
              className="text-gray-400 transition-colors hover:text-gray-200"
            >
              GitHub
            </a>
          )}
        </div>
      </motion.div>

      {/* glow shadow عند hover */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 rounded-2xl shadow-[0_0_50px_15px_rgba(255,255,255,0.2)] z-20 pointer-events-none"
      />
    </motion.div>
  );
};

export default ProjectCard;

