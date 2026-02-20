import React from 'react'

export default function Footer() {
  return (
    <Footer className="bg-[#111827] text-white py-8">
      <div className='w-[90%] mx-auto grid md:grid-cols-2 lg:grid-cols-3 [40%-25%-25%] gap-[5%]'>
        <div>
          <h2 className='text=[#60A5FA] text-xl font-bold mb-5'>Shopifya</h2>
          <p className='text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Veniam asperiores officiis quae eius vel fuga nam? Laboriosam magnam nemo, odio quasi, 
            ratione molestias eius delectus voluptates quae ea alias vero.</p>
        </div>
        <div>
          <h2 className='mb-5'>Quick Links</h2>
          <ul className="flex flex-col justify-center gap-2">
            <li>
              <Link to={"/products"}>Products</Link>
            </li>
            <li>
              <Link to={"/cart"}>Cart</Link>
            </li>
            <li>
              <Link to={"/wishlist"}>Wishlist</Link>
            </li>
            <li>
              <link to={"/my-orders"}>My Orders</link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className='mb-5'>Contact US</h2>
          <ul className="flex flex-col justify-center gap-2">
            <li className='flex items-center gap-3 cursor-pointer text-[#818690]'>
              <i class="fa-solid fa-envelope"></i>
              <p className="">Support@shopifya.com</p>
            </li>
            <li className='flex items-center gap-3 cursor-pointer text-[#818690]'>
            <i class="fa-solid fa-phone"></i>
              <p className="">+1 (555) 123-456</p>
            </li>
            <li className='flex items-center gap-3 cursor-pointer text-[#818690]'>
              <i class="fa-solid fa-location-dot"></i>
              <p className="">123 Commerce ST,NY</p>
            </li>
          </ul>
        </div>
      </div>
    </Footer>
  )
}
