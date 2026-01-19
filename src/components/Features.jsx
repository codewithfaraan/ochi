import { motion } from 'motion/react'
import React, { useState } from 'react'
import {gsap, Power4} from 'gsap'
function Features() {

    const [ishovering,sethovering] = useState(false)
  return (
    <div  className='w-full py-20'>
        <div  className='w-full px-20 border-b-1 border-zinc-300 pb-15'>
            <h1 className='tracking-tight font-[fonta] text-3xl lg:text-8xl '>Featured Projects</h1>
        </div>
        <div className='px-20'>
            <div className="cards w-full flex-row-reverse lg:flex  gap-10">
            <div 
               className="cardcontainer relative mt-10 w-[70vw] -ml-10 md:-ml-5 lg:w-1/2 h-[50vh] md:w-[80vw] lg:h-[75vh]">
           
                <div className='card w-full rounded-xl  overflow-hidden h-full'>
                    <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="" />
                </div>
            </div>
             <div className="cardcontainer relative  mt-10 w-[70vw] -ml-10 md:-ml-5 md:w-[80vw] lg:w-1/2 h-[50vh] lg:h-[75vh]">
                <div className='card w-full rounded-xl  overflow-hidden h-full'>
                     
                    <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png" alt="" />
                </div>
            </div>
        </div>
        </div>
</div>
  )
}

export default Features
