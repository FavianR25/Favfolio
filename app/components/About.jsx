import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "motion/react";

const About = () => {
  // Single Skills & Tools array using existing project assets
  // To add a new skill, just push another object with { label, icon }
  const skills = [
    { label: 'JavaScript', icon: assets.js },
    { label: 'Figma', icon: assets.figma },
    { label: 'Git', icon: assets.git },
    { label: 'MongoDB', icon: assets.mongodb },
    { label: 'Mysql', icon: assets.mysql },
    { label: 'React', icon: assets.rct }, // replace with skill logo
    { label: 'Next.js', icon: assets.nextjs }, // replace with skill logo
    { label: 'Tailwind', icon: assets.tailwind }, // replace with skill logo
    { label: 'Node.js', icon: assets.node }, // replace with skill logo
    { label: 'Java', icon: assets.java }, // replace with skill logo
    { label: 'Python', icon: assets.py }, // replace with skill logo
    { label: 'Jupyter', icon: assets.jupyter }, // replace with skill logo
    { label: 'TypeScript', icon: assets.ts }, // replace with skill logo
    { label: 'TensorFlow', icon: assets.tf }, // replace with skill logo
    { label: 'WordPress', icon: assets.wordpress }, // replace with skill logo
  ]

  const SkillCard = ({ item, index }) => {
    const [flipped, setFlipped] = useState(false)

    const handleEnter = () => setFlipped(true)
    const handleLeave = () => setFlipped(false)
    const handleClick = () => setFlipped((f) => !f)

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        role='button'
        tabIndex={0}
        className='group relative h-24 rounded-lg border border-purple-500 bg-neutral-900/60 hover:bg-purple-600/10 shadow-lg duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]'
        style={{ 
          perspective: '1000px',
          animation: `float 4s ease-in-out infinite ${index * 0.2}s`
        }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className='relative w-full h-full'
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className='absolute inset-0 flex items-center justify-center' style={{ backfaceVisibility: 'hidden' }}>
            <Image src={item.icon} alt={item.label} width={40} height={40} className='w-10 h-10' />
          </div>
          <div className='absolute inset-0 flex items-center justify-center text-sm text-white' style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}>
            {item.label}
          </div>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div id='about' className='w-full px-[12%] py-10 scroll-mt-20 relative'
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 1}}
    >
      {/* subtle table/grid background */}
      <motion.div
        aria-hidden
        initial={{opacity: 0}}
        whileInView={{opacity: 0.35}}
        transition={{duration: 0.8}}
        className='pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(transparent,black_70%)]'>
        <div className='absolute inset-6 rounded-2xl border border-neutral-800/70'></div>
        <div className='grid grid-cols-12 gap-px w-full h-full'>
          {[...Array(120)].map((_,i)=> (
            <div key={i} className='bg-neutral-900/70'></div>
          ))}
        </div>
      </motion.div>
      <motion.h4
        initial={{y: -20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5, delay: 0.5}}
        className='text-center mg-2 text-lg font-Ovo text-purple-300'>Introduction</motion.h4>
      <motion.h2 
        initial={{y: -30, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.8}}
        className='text-center text-5xl font-Ovo text-white'>About Me</motion.h2>
      <motion.div 
        initial={{opacity: 0}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.8}}
        className='flex w-full flex-col lg:flex-row items-center gap-16 lg:gap-20 my-16'>
        <motion.div 
          initial={{scale: 0.95, opacity: 0}}
          whileInView={{scale: 1, opacity: 1}}
          transition={{duration: 0.5, delay: 0.3}}
          className='w-64 sm:w-80 rounded-3xl max-w-none self-center'>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
              className='rounded-3xl ring-2 ring-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.25)] overflow-hidden'>
              <Image src={assets.clarent} alt='user' className='w-full rounded-3xl'/>
            </motion.div>
        </motion.div>
        <motion.div 
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{duration: 0.6, delay: 0.4}}
        className='flex-1 self-center'>
            {/* Education brief text (customize freely) */}
            <p className='mb-10 max-w-2xl font-Ovo text-neutral-300'>
              My name is Favian Rifqi Ramadhan, a Computer Science student at Binus University majoring in Software Engineering. 
              Passionate about web development, machine learning, and cloud computing, 
              I strive to build impactful projects and grow through continuous learning and collaboration.
            </p>

            {/* Skills & Tools */}
            <div className='space-y-4'>
              <h3 className='text-white font-semibold'>Skills & Tools</h3>
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
                {skills.map((item, i) => (
                  <SkillCard key={i} item={item} index={i} />
                ))}
              </div>
            </div>

        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About
