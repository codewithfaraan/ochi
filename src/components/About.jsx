import React from 'react'

function About() {
  return (
    <div className='w-full p-20 text-black rounded-tr-3xl rounded-tl-3xl bg-[#CDEA68]'>
      <h1 className='text-[3vw] leading-[3.2vw] tracking-tight font-[fonta]'>We craft category-defining presentations, 
        brand identities, and digital experiences that drive funding, 
        sales, and market leadership.</h1>
        <div className='border-t-1 mt-15 border-[#1a1e09] flex gap-3 py-10'>
            <div className='w-1/2 py-4'>
           <h1 className='text-black text-4xl mb-3 capitalize mt-2'> our approch</h1>
           <button className='border-0 bg-black text-white flex items-center gap-5 rounded-full py-3 px-5'>Read More
            <div className='w-5 h-5 rounded-full bg-white'></div>
           </button>
            </div>
            <div className='w-1/2 h-[70vh] bg-amber-900 overflow-hidden rounded-3xl'>
           <img className='h-full w-full object-cover' src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="" />
            </div>
        </div>
    </div>
  )
}

export default About
