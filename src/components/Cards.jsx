import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen flex items-center gap-10'>
        <div className="card-container w-1/2 h-[50vh]">
          <div className='w-full h-full flex items-center justify-center bg-green-600 rounded-3xl'>
            <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
          </div>
        </div>
      <div className="card-container w-1/2 h-[50vh] flex items-center gap-10">
            <div className='w-1/2 h-full flex items-center justify-center bg-green-500 rounded-3xl'> <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" /></div>
              <div className='w-1/2 h-full flex items-center justify-center bg-green-500 rounded-3xl'> <img className='w-50 h-20 object-cover'  src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" /></div>
        </div>
    </div>
  )
}

export default Cards
