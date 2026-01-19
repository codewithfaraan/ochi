import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen flex-row-reverse lg:flex items-center lg:gap-10 mb-55 lg:mb-2'>
        <div className="card-container lg:w-1/2 ml-2 w-[90vw] h-[40vh] lg:h-[50vh]">
          <div className='w-full h-full flex items-center justify-center bg-green-600 rounded-3xl'>
            <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
          </div>
        </div>
      <div className="card-container lg:w-1/2 ml-2 w-[90vw] h-[40vh] lg:h-[50vh] flex-row-reverse lg:flex  mt-2 items-center lg:gap-10">
            <div className='lg:w-1/2 w-[90vw] h-full mb-2 flex items-center justify-center bg-green-500 rounded-3xl'> <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" /></div>
              <div className='lg:w-1/2 w-[90vw] h-full flex items-center justify-center bg-green-500 rounded-3xl'> <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" /></div>
        </div>
    </div>
  )
}

export default Cards
