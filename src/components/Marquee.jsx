import React from 'react'
import { motion } from "motion/react"
function Marquee() {
  return (
  <div data-scroll data-scroll-section data-scroll-speed="-.001" className='w-full py-15 sm:py-20 lg:py-30 bg-[#004D43] rounded-tl-3xl rounded-tr-3xl'>
  <div className='text flex whitespace-nowrap overflow-hidden pr-30 border-t-1 border-b-1 '>

    {[1,2,3].map((i) => (
      <motion.h1
        key={i}
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
        className='text-[60vw] sm:text-[40vw] lg:text-[34vw] font-[fontc] font-semibold tracking-tight uppercase 
                   -mb-[3vw] -mt-[5.8vw] leading-none'
      >
        We are Ochi
      </motion.h1>
    ))}

  </div>
</div>

  )
}

export default Marquee
