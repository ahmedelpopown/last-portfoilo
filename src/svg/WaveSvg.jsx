// AnimatedWaveBackground.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WaveSvg = ({ darkMode }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
 <>
 
 </>
  );
};

export default WaveSvg;

 