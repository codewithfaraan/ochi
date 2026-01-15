import { motion } from 'motion/react'
import React, { useState } from 'react'
import {gsap, Power4} from 'gsap'
function Features() {

    const [ishovering,sethovering] = useState(false)
  return (
    <div  className='w-full py-20'>
        <div  className='w-full px-20 border-b-1 border-zinc-300 pb-15'>
            <h1 className='tracking-tight font-[fonta] text-8xl '>Featured Projects</h1>
        </div>
        <div className='px-20'>
            <div className="cards w-full flex gap-10">
            <div onMouseEnter={()=> sethovering(true)} 
            onMouseLeave={()=>sethovering(false)}
               className="cardcontainer relative mt-10 w-1/2 h-[75vh]">
            <h1 className='absolute left-full top-1/2 z-[9] -translate-x-1/2 -translate-y-1/2 text-[4vw] text-[#CDEA68]'>
             <h1 className='absolute z-[9] right-full flex top-1/2 overflow-hidden translate-x-1/2 -translate-y-1/2 text-[4vw] text-[#CDEA68]'>{'FYDE'.split("").map((item,index)=>(
                        <motion.span key={index} initial={{y:"100%"}} animate={ishovering  ? {y:"0"}:{y:"100%"}} transition={{ease:[0.22,1,0.36,1],delay:index*.1}} className='inline-block translate-y-full'>{item}</motion.span>
                     ))}</h1>
            </h1>
                <div className='card w-full rounded-xl  overflow-hidden h-full'>
                    <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="" />
                </div>
            </div>
             <div className="cardcontainer relative  mt-10 w-1/2 h-[75vh]">
                <div className='card w-full rounded-xl  overflow-hidden h-full'>
                     <h1 className='absolute z-[9]  right-full top-1/2 translate-x-1/2 -translate-y-1/2 text-[4vw] text-[#CDEA68]'>{'VISE'.split("").map((item,index)=>(
                        <span key={index} >{item}</span>
                     ))}</h1>
                    <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png" alt="" />
                </div>
            </div>
        </div>
        </div>
</div>
  )
}

export default Features
