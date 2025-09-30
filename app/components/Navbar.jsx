import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const Navbar = () => {
  
  const [isScroll, setIsScroll] = useState(false)
  const sideMenuRef = useRef();
  const openMenu = ()=>{
    sideMenuRef.current.style.transform = 'translateX(-16rem)'
  }
  const closeMenu = ()=>{
    sideMenuRef.current.style.transform = 'translateX(16rem)'
  }

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      if(scrollY > 50){
            setIsScroll(true)
      } else {
            setIsScroll(false)
      }
    })

  },[])


  
  return (
    <>
    {/* removed fixed header background to prevent gray overlay while scrolling */}
      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4
       flex items-center justify-between z-50 ${isScroll ? "bg-neutral-900/70 backdrop-blur-lg shadow-sm" : ""}`}>
        <a href="#top">
            <Image src={assets.newlogo} alt=" " className='w-32 md:w-36 lg:w-40 cursor-pointer mr-14'/>
        </a>
        <ul className='hidden md:flex items-center gap-6 lg:gap-8
         rounded-full px-12 py-3 bg-neutral-900/70 shadow-sm'>
            <li>
                <a className='font-Ovo hover:text-purple-400' href="#top">Home</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' href="#about">About</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' href="#work">Projects</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' href="#contact">Contact</a>
            </li>
        </ul>
        <div className='flex items-center gap-4'>
            <a href="#contact" className='hidden lg:flex items-center
             gap-3 px-10 py-2.5 border border-purple-500 text-purple-300 rounded-full ml-4 font-Ovo hover:bg-purple-600/10'>Contact <Image src={assets.arrow_icon_dark}
             alt="" className='w-3' /></a>

             <button className='block md:hidden ml:3' onClick={openMenu}>
               <Image src={assets.menu_white} alt='' className='w-6'/>
             </button>

             {/* mobile menu */}

             <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed 
             -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-neutral-900 transition duration-500'>
              
              <div className='absolute right-3 top-6' onClick={closeMenu}>
                <Image src={assets.close_white} alt='' className='w-5 cursor-pointer' />
              </div>

              <li>
                <a className='font-Ovo hover:text-purple-400' onClick={closeMenu} href="#top">Home</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' onClick={closeMenu} href="#about">About</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' onClick={closeMenu} href="#work">Projects</a>
            </li>
            <li>
                <a className='font-Ovo hover:text-purple-400' onClick={closeMenu} href="#contact">Contact</a>
            </li>
             </ul>
        </div>
      </nav>
    </>
  )
}

export default Navbar
