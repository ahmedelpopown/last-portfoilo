import { motion } from "framer-motion";
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15 // يظهر الكروت واحدة واحدة
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9 }
};

const SkillProgress = ({  level }) => {
    
  return (
 <motion.div
    className="w-full h-2 overflow-hidden bg-gray-200 rounded-full dark:bg-gray-700"
    initial={{ width: 0 }}
    animate={{ width: level + "%" }}
    transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
  >
    <div className="h-full bg-black rounded-full dark:bg-white" />
  </motion.div>
  );
};

export default SkillProgress;
