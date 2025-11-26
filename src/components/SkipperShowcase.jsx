import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";


import img1 from "../components/11/appi.jpg";
import img2 from "../components/11/acchu.jpg";
import img3 from "../components/11/razik.jpg";
import img4 from "../components/11/saif.jpg";
import img5 from "../components/11/rafeez.jpg";
import img6 from "../components/11/sahil.jpg";
import img7 from "../components/11/rahil.jpg";
import img8 from "../components/11/adil.jpg";
import img9 from "../components/11/kaisaf.jpg";
import img10 from "../components/11/mehroo.jpeg";
import img11 from "../components/11/ashwi.jpg";

const TEAM = [
  { name: "Appi", avatar: img1, role: "Captain" },
  { name: "Acchu", avatar: img2, role: "Vice Captain" },
  { name: "Razik", avatar: img3, role: "Player" },
  { name: "Saif", avatar: img4, role: "Player" },
  { name: "Rafeez", avatar: img5, role: "Player" },
  { name: "Sahil", avatar: img6, role: "Player" },
  { name: "Rahil", avatar: img7, role: "Player" },
  { name: "Adil", avatar: img8, role: "Player" },
  { name: "Kaisaf", avatar: img9, role: "Player" },
  { name: "Mehroo", avatar: img10, role: "Player" },
  { name: "Ashwi", avatar: img11, role: "Player" },
];

const SkipperShowcase = () => {
  const [active, setActive] = useState(null); // null = no hover
  const [spot, setSpot] = useState({ x: 0, y: 0, r: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    setSpot({ x, y, r: 260 });
  };

  const handleMouseLeave = () => setSpot((s) => ({ ...s, r: 0 }));

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center"
      style={{
        ["--spot-x"]: `${spot.x}px`,
        ["--spot-y"]: `${spot.y}px`,
        ["--spot-r"]: `${spot.r}px`,
      }}
    >
      {/* Row of Avatars */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-wrap justify-center gap-4 mb-6 -mt-50"
      >
        {TEAM.map((m, idx) => (
  <motion.div
    key={idx}
    whileHover={{ scale: 1.15 }}
    className={`relative group cursor-pointer aspect-square w-20 md:w-24 overflow-hidden rounded-xl border shadow-lg transition-all duration-200 ${
      idx === active ? "border-black" : "border-white/30"
    }`}
    onMouseEnter={() => setActive(idx)}
    onMouseLeave={() => setActive(null)}
  >
    <img
  src={m.avatar}
  alt={m.name}
  className="w-full h-35 object-cover object-center"
  style={{ objectPosition: "center" }}
/>

  </motion.div>
))}

      </motion.div>

      {/* Center Content */}
      <AnimatePresence mode="wait">
        {active === null ? (
          // Show TEAM 11EVEN by default
          <motion.div
            key="team-title"
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center font-bold select-none"
            style={{
              fontFamily: "Thunder",
              fontSize: "clamp(3rem, 10vw, 12rem)",
              lineHeight: 1,
              color: "linear-gradient(90deg, #ff5a5a, blue, #00ffff)",
            }}
          >
            TEAM 11EVEN
          </motion.div>
        ) : (
          // Show hovered member name (slide up from bottom)
          <motion.div
            key={TEAM[active].name}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center uppercase font-bold select-none"
            style={{
              fontFamily: "Anton, Inter, sans-serif",
              fontSize: "clamp(3rem, 8vw, 10rem)",
              lineHeight: 1,
              color: "#ff5a5a",
            }}
          >
            {TEAM[active].name}
          </motion.div>
        )}
        
      </AnimatePresence>
      

     
    </section>
  );
};

export default SkipperShowcase;
