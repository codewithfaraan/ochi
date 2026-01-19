import React from 'react'

function About() {
  return (
    <div className='w-full p-20 text-black rounded-tr-3xl rounded-tl-3xl bg-[#CDEA68]'>
      <h1 className='text-[3vw] leading-[3.2vw] tracking-tight font-[fonta]'>We craft category-defining presentations, 
        brand identities, and digital experiences that drive funding, 
        sales, and market leadership.</h1>
        <div className='border-t-1 mt-10 lg:mt-15 border-[#1a1e09] flex gap-3 py-10'>
            <div className='w-1/2 flex sm:flex-none md:flex-none lg:flex-wrap gap-7 sm:gap-45 md:gap-70 py-4'>
           <h1 className='text-black text-[7vw] sm:text-[5vw]   lg:text-4xl  mb-3 capitalize -mt-8  lg:mt-2'> our approch</h1>
           <button className='border-0 bg-black h-8 sm:h-10    text-white flex items-center gap-10 rounded-full text-[3vw] md:text-[1.7vw] sm:text-[2vw] px-5'>Read More
            <div className='lg:w-5 lg:h-5 w-3 h-3 rounded-[50%] lg:rounded-full bg-white'></div>
           </button>
            </div>
            <div className='lg:w-1/2 -ml-30 -mr-10 lg:mt-20 mt-23 h-[70vh] bg-amber-900 overflow-hidden rounded-3xl'>
           <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="" />
            </div>
        </div>
    </div>
  )
}

export default About
