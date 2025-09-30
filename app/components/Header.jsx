import React from "react";
import Particles from "./Particles";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/cv.pdf';
  link.download = 'Favian_Rifqi_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Header = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 -z-10">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
          className="w-full h-full"
        />
      </div>

      {/* Hero Content (text-based, no profile photo) */}
      <div className="w-11/12 max-w-4xl text-center mx-auto h-full flex flex-col items-center justify-center gap-6">
        <motion.h3
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-xl font-Ovo text-purple-300"
        >
          Hello World!, I’m Favian Rifqi
        </motion.h3>
        <motion.h1
          initial={{ opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-Ovo leading-tight"
        >
          Driven by curiosity, collaboration, and continuous learning
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto font-Ovo text-neutral-300 text-sm sm:text-base md:text-lg"
        >
          Exploring web development, AI, and cloud technologies while shaping impactful digital projects
        </motion.p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <motion.a
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            href="#about"
            className="px-10 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-2 font-semibold shadow-[0_0_0_2px_rgba(168,85,247,0.25)] hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 animate-pulse hover:animate-bounce"
            style={{ animation: 'float 3s ease-in-out infinite 0.3s' }}
          >
            About me
            <Image src={assets.right_arrow_white} alt="" className="w-4" />
          </motion.a>
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            onClick={downloadCV}
            className="px-10 py-3 rounded-full border-2 border-purple-500 text-purple-300 flex items-center gap-2 hover:bg-purple-600/10 hover:border-purple-400 font-semibold shadow-[0_0_0_2px_rgba(168,85,247,0.15)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300"
            style={{ animation: 'float 3s ease-in-out infinite 0.45s' }}
          >
            CV
            <Image src={assets.arrow_icon_dark} alt="" className="w-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Header;
