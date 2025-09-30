import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='mt-20'>
      <div className="text-center">
        <Image src={assets.newlogo} alt='' className='w-36 mx-auto mb-2'/>
        <div className='w-max flex items-center gap-2 mx-auto'>
            <Image src={assets.mail_icon} alt='' className='w-6'/>
            favianramadhan65@gmail.com
            </div> 
      </div>

      <div className="text-center sm:flex items-center justify-between border-t 
      border-gray-400 mx-[10%] mt-12 py-6">
        <p>
            copy right @favfolio
        </p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
            <li> 
                <a target='_blank' href="https://github.com/FavianR25">Github</a>
            </li>
            <li> 
                <a target='_blank' href="https://www.linkedin.com/in/favian-rifqi-ramadhan-b2b10a381">Linkedin</a>
            </li>
            <li> 
                <a target='_blank' href="https://www.instagram.com/vianrq_?igsh=MWFtZ3ZibTQxeWVkaQ==">Instagram</a>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
