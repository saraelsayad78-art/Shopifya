import React from 'react'
import FeaturedProducts from '../FeaturedProducts/FeaturedProducts'

export default function Home() {
  return (
    <section>
      <header className='min-h-[70vh] bg-gradient-to-r from-[#2159E2] to-[#6027AE] flex items-center'>
        <div className='w-[85%] mx-auto'>
          <div>
            <h1 className='text-4xl text-white font-bold'>Discover Amazin <br/> <span className='text-[#FACC15]'>Products</span></h1>
            <p className='text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores in at, 
              inventore tempora veniam quibusdam.</p>
            <div className='flex items-center gap-6 mt-4'>
              <button className='bg-[#2563eb] px-6 py-3 rounded-md text-white'>Shop Now</button>
              <button className='bg-white px-6 py-3 rounded-md'>View Electronies</button>
            </div>
          </div>
        </div>
      </header>
      <section className='py-10 myContainer text-center'>
        <div>
          <h2 className='text-3xl font-bold mb-3'>Why Choose Shopifya</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo, vitae!</p>
        </div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-8'>
          <div className='flex flex-col items-center'>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-center justify-center mb-3'>
              <i className="fa-solid fa-truck-moving text-main"></i>
            </div>
            <h3 className='mb-3 text-xl font-bold'>Free Shipping</h3>
            <p>Free shipping on orders over $50</p>
          </div>
          <div className='flex flex-col items-center'>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-center justify-center mb-3'>
              <i className="fa fa-circle-notch fa-spin text-main"></i>
            </div>
            <h3 className='mb-3 text-xl font-bold'>Secure Payment</h3>
            <p>100% secure payment processing </p>
          </div>
           <div className='flex flex-col items-center'>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-center justify-center mb-3'>
              <i className="fa-light fa-headphones text-main"></i>
            </div>
            <h3 className='mb-3 text-xl font-bold'>24/7 Support</h3>
            <p>Round-the-clock customer support</p>
          </div>



        </div>
      </section>
      <FeaturedProducts></FeaturedProducts>
      
    </section>
  
  )
}
