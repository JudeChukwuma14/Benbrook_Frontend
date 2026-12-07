

import React from 'react'

const ProductSkeleton = () => {
  return (
   <div className=" bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl  transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className=" relative h-64 w-full bg-gray-50 overflow-hidden">

        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-3xl px-3.5 py-1.5 rounded-full">
        
        </div>
      </div>

      <div className=" p-6 space-y-4">
       <div className=' h-5 bg-gray-200 rounded w-full'></div>
       <div className=' h-5 bg-gray-200 rounded w-3/4'></div>
       <div className=' h-5 bg-gray-200 rounded w-1/4'></div>

       <div className=' flex gap-3 pt-2'>
        <div className=' h-10 bg-gray-200 rounded-xl flex-1'></div>
        <div className=' h-10 bg-gray-200 rounded flex-1'></div>
       </div>
      </div>
    </div>
  )
}

export default ProductSkeleton