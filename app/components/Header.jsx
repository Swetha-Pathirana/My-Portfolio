import { assets } from '@/assests/assets'
import Image from 'next/image'
import React from 'react'

export default function Header() {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4'>
      <div className=''>
        <Image src={assets.profile_img} alt='' className='rounded-full w-32 '/>
      </div>
        <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo'>Hi! I'm Swetha Pathirana 
        <Image src={assets.hand_icon} alt='' className='rounded-full w-6'/>
        </h3>
       <h1 className=' text-3xl sm:text-6xl  lg:text-[55px] font-Ovo'> Undergraduate | Frontend Developer </h1> 
       <p className='max-w-2xl mx-auto font-Ovo'>I'm a Frontend Developer from Sri Lanka, Currently finished my Higher National Diploma in Information Technology. I'm passionate about learning new It Technologies,Such as a React, Nextjs, Expressjs, Nodejs. </p>
   
   <div className='flex flex-col sm:flex-row items-center gap-4 mt-4 '>
    <a href="#contact" className='px-10 py-3 border rounded-full border-white bg-black text-white flex items-center gap-2 '>contact me 
        <Image src={assets.right_arrow_white} alt='' className='w-3'/>

    </a>
        <a href="/sample-resume.pdf" download 
        className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2 '>
        my Resume 
        <Image src={assets.download_icon} alt='' className='w-3'/>

    </a>
   </div>
   
   
   
   
   
    </div>
  )
}
