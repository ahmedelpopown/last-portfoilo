// VantaGlobeBackground.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

const VantaGlobeBackground = () => {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    if (!vantaEffect.current && vantaRef.current) {
      vantaEffect.current = GLOBE({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 500,
        minWidth: 500,
        scale: 1.0,
        scaleMobile: 1.0,
        backgroundColor: 0x861414,
      });
    }

    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{ width: "100%", height: "700px", position: "absolute", top: 0, left: 0, zIndex: -10 }}
    />
  );
};

export default VantaGlobeBackground;
