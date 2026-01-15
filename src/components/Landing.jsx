import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { motion } from "motion/react"
function Landing() {
  return (
      <div data-scroll data-scroll-section data-scroll-speed="-.3" className='w-full h-screen bg-zinc-900 pt-1'>
      <div className='textstructure mt-35 px-20'>
        {['we create','eye opening','presentation'].map((item,index)=>{
          return     <div key={index} className='markers font-[fontb]'>
  <div  className='w-fit flex items-center overflow-hidden'>
    {index===1 && (<motion.div initial={{width:"0%"}} animate={{width:"8vw"}} transition={{ease:[0.76, 0, 0.24, 1]}} className='w-[8vw] h-[6vw] rounded-md bg-amber-600 relative top-[0.5vw] mr-[1vw]'>  </motion.div>)}
    <h1 key={index} className=' text-[10vw] uppercase leading-[8vw]  tracking-tight font-light'>{item}</h1></div>
        </div> 
        })}
      </div>
      <div className='border-t-[1px] border-zinc-800 mt-[5vw]  flex items-center justify-between py-[1vw] px-[6vw]'>
{["Presentation and storytelling agency","For innovation teams and global brands "].map((item,index)=>(
    <p key={index} className='text-[1.5vw] font-light tracking-tight leading-none'>{item}</p>
))}
<div className='start flex items-center justify-between gap-1.5'>
    <div className='border-[1px] rounded-full py-[1vw] px-[2vw] text-[1.5vw] capitalize'>start the project</div>
    <div className='w-10 h-10 border-[2px] rounded-full flex items-center justify-center'>
        <span className='rotate-320 text-2xl font-light'>
            <FaArrowRight />
        </span>
    </div>
</div>
      </div>
    </div>
  )
};

export default Landing;
