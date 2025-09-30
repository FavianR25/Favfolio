import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "motion/react";

const Contact = () => {
  
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "dfb5656e-5a55-45f9-8792-6ee20c48b1d0");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };  
  return (
    <motion.div 
    initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 1}}
    id='contact' className='w-full px-[12%] py-16 scroll-mt-20 relative'>
      {/* decorative table/grid background */}
      <motion.div
        aria-hidden
        initial={{opacity: 0}}
        whileInView={{opacity: 0.4}}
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
        transition={{duration: 0.5, delay: 0.3}}
       className='text-center mg-2 text-lg font-Ovo text-purple-300'>Contact Me</motion.h4>
      <motion.h2
      initial={{y: -20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5, delay: 0.5}}
      className='text-center text-5xl font-Ovo text-white'>Get in touch</motion.h2>

      <motion.form 
      initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.6, delay: 0.6}}
      onSubmit={onSubmit} className='max-w-3xl mx-auto bg-neutral-950/60 backdrop-blur-sm border border-neutral-800 rounded-2xl p-6 md:p-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 mb-6'>
            <motion.input 
            initial={{x: -24, opacity: 0}}
              whileInView={{x: 0, opacity: 1}}
              transition={{duration: 0.5}}
            type='text' placeholder='Enter name' required className='w-full p-3 outline-none border border-neutral-800 rounded-md bg-neutral-900/80 focus:bg-neutral-900 text-white placeholder:text-neutral-500' name='name'/> 
            <motion.input
            initial={{x: 24, opacity: 0}}
              whileInView={{x: 0, opacity: 1}}
              transition={{duration: 0.5, delay: 0.05}}
            type='email' placeholder='Enter email' required className='w-full p-3 outline-none border border-neutral-800 rounded-md bg-neutral-900/80 focus:bg-neutral-900 text-white placeholder:text-neutral-500' name='email'/>           
        </div>
        <motion.textarea
        initial={{y: 24, opacity: 0}}
              whileInView={{y: 0, opacity: 1}}
              transition={{duration: 0.5, delay: 0.1}}
         rows='6' placeholder='Enter Message' required className='w-full p-4 outline-none border border-neutral-800 rounded-md bg-neutral-900/80 focus:bg-neutral-900 text-white placeholder:text-neutral-500 mb-6' name='message'> 
        </motion.textarea>
        <div className='flex items-center justify-center'>
          <motion.button 
          whileHover={{scale:1.03}}
          whileTap={{scale:0.98}}
          type='submit' className='py-3 px-8 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white rounded-full duration-200 cursor-pointer'>
            Send Now <Image src={assets.right_arrow_white} alt='' className='w-4' />
          </motion.button>
        </div>

         <p className='mt-4 text-center text-neutral-300'>{result}</p>
      </motion.form>
    </motion.div>
  )
}

export default Contact
