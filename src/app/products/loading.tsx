import React from 'react'

export default function loading() {
  return <>
  <div className='h-screen w-full text-center flex items-center'>
  <div className='mx-auto'>
  <p className='text-2xl font-bold'><span className='text-white bg-black px-3 py-1 rounded-xl me-1'>S</span>ShopMart</p>
<div className="loader mx-auto my-2">
  <span className="inner-loader"></span>
</div>

  </div>
  </div>
  </>
}
