
import React, { useEffect, useState } from 'react'

function Eyes() {
   const [rotate,setRotate] = useState(0)

    useEffect(()=>{
        window.addEventListener("mousemove",(e)=>{
            let mouseX = e.clientX;
            let mouseY = e.clientY;

            let deltaX = mouseX - innerWidth/2
            let deltaY = mouseY - innerHeight/2

            let angle = Math.atan2(deltaY,deltaX) * (180/Math.PI)
            setRotate(angle-180)
        })
    })
  return (
    <div className='w-full h-screen overflow-hidden'>
      <div data-scroll  data-scroll-speed="-.7" className='relative w-full h-full bg-center bg-cover bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")]'>
      <div className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] flex gap-5 '>
        <div className='w-[35vw] flex items-center justify-center h-[35vw] sm:h-[25vw] sm:w-[25vw] md:h-[25vw] md:w-[25vw] lg:h-[20vw] lg:w-[20vw] rounded-full bg-zinc-100'>
            <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative '>
             <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 w-full h-10 '>
                <div className='w-5 h-5 bg-zinc-50 rounded-full'></div>
             </div>
            </div>
        </div>
        <div className='w-[35vw] h-[35vw] sm:h-[25vw] sm:w-[25vw] md:h-[25vw] md:w-[25vw] lg:h-[20vw] lg:w-[20vw] flex items-center justify-center rounded-full bg-zinc-100'>
             <div className='w-2/3 h-2/3 bg-zinc-900 rounded-full relative '>
           <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}} className='line absolute top-1/2 left-1/2 w-full h-10 '>
                <div className='w-5 h-5 bg-zinc-50 rounded-full'></div>
             </div>
            </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Eyes 
