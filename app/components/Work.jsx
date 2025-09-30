import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React, { useMemo, useState } from 'react'
import { motion } from "motion/react";
import { FaGithub } from 'react-icons/fa'

const Work = () => {
  const [visibleCount, setVisibleCount] = useState(4)

  const visibleProjects = useMemo(() => workData.slice(0, visibleCount), [visibleCount])

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, workData.length))
  }

  return (
    <motion.div
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 1}}
    id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4 
      initial={{y: -20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5, delay: 0.5}}
      className='text-center mg-2 text-lg font-Ovo text-purple-300'>Portfolio</motion.h4>
      <motion.h2 
      initial={{y: -20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5, delay: 0.5}}
      className='text-center text-5xl font-Ovo text-white'>My latest work</motion.h2>

      <motion.div
      initial={{y: -20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.6, delay: 0.6}}
      className='grid grid-cols-1 md:grid-cols-2 gap-6 my-10'>
        {visibleProjects.map((project, index)=>(
          <motion.article 
          key={index}
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{ once: true, amount: 0.3 }}
          transition={{duration: 0.5, delay: 0.1 * (index % 2)}}
          className='group rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 flex flex-col h-full'>
            <div className='relative w-full aspect-[16/10] overflow-hidden'>
              {/* replace with project image */}
              <Image src={project.image || "https://via.placeholder.com/600x400"} alt={project.title} fill className='object-cover scale-100 group-hover:scale-105 duration-500' />
            </div>
            <div className='p-5 border-t border-neutral-800 flex flex-col flex-1'>
              <h3 className='text-white text-xl font-semibold mb-1'>{project.title}</h3>
              {project.subtitle && <p className='text-sm text-purple-300 mb-3'>{project.subtitle}</p>}
              <p className='text-neutral-300 leading-relaxed mb-4'>{project.description}</p>

              {project.tech?.length > 0 && (
                <div className='flex flex-wrap gap-2 mb-5'>
                  {project.tech.map((t, i) => (
                    <span key={i} className='text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-200 border border-neutral-700'>
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className='flex items-center gap-3 mt-auto'>
                {project.liveUrl && (
                  <a href={project.liveUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-white duration-200'>
                    View Project
                    <Image src={assets.right_arrow_white} alt='view' className='w-4 h-4' />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target='_blank' rel='noreferrer' className='inline-flex items-center justify-center w-10 h-10 rounded-full border border-neutral-700 hover:border-purple-500 text-white duration-200'>
                    <FaGithub className='w-5 h-5' />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {visibleCount < workData.length && (
        <div className='flex justify-center'>
          <motion.button
            whileHover={{scale: 1.03}}
            whileTap={{scale: 0.98}}
            onClick={handleLoadMore}
            className='px-6 py-3 rounded-full border border-purple-600 text-purple-300 hover:bg-purple-600/10 duration-200'>
            See More
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}

export default Work
