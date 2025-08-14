import { assets } from '@/assests/assets'
import Image from 'next/image'
import React from 'react'

function Footer() {
  return (
    <div className='mt-20'>
      <div className="text-center">
        <Image src={assets.logo} alt='' className='w-36 mx-auto mb-2'/>
        <div className=" w-max flex items-center gap-2 mx-auto">
             <Image src={assets.mail_icon} alt='' className='w-6 '/>
         swethapathirana2002@gmail.com
        </div>
      </div>
      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
        <p>@ 2025 Swetha Pathirana. All rights reserved.</p>
        <ul>
            <li>
                <a href="https://github.com/Swetha-Pathirana" target='_blank'>GitHub</a>
            </li>
             <li>
                <a href="http://linkedin.com/in/swetha￾pathirana-16383033a" target='_blank'>Linkedin</a>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
