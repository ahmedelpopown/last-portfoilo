import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ParallaxCircle = () => {
  const sectionRef = useRef(null);

  // Foreground
  const yFront = useMotionValue(200);
  const blurFrontVal = useMotionValue(30);
  const blurFront = useTransform(blurFrontVal, b => `blur(${b}px)`);

  // Background (أبطأ)
  const yBack = useMotionValue(250);
  const blurBackVal = useMotionValue(40);
  const blurBack = useTransform(blurBackVal, b => `blur(${b}px)`);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;

          // foreground
          yFront.set(200 - p * 200);
          blurFrontVal.set(30 - p * 25);

          // background أبطأ
          yBack.set(250 - p * 120);
          blurBackVal.set(40 - p * 30);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[700px] bg-[#0b0b0e] overflow-hidden"
    >
      {/* BACK LAYER */}
      <motion.div
        style={{ y: yBack, filter: blurBack }}
        className="
          absolute
          left-1/2
          bottom-[-450px]
          -translate-x-1/2
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-white/10
        "
      />

      {/* FRONT LAYER */}
      <motion.div
        style={{ y: yFront, filter: blurFront }}
        className="
          absolute
          left-1/2
          bottom-[-400px]
          -translate-x-1/2
          w-[800px]
          h-[800px]
          rounded-full
          bg-gradient-to-t
          from-white/30
          to-white/5
          shadow-[0_0_120px_rgba(255,255,255,0.15)]
        "
      />
    </section>
  );
};

export default ParallaxCircle;
