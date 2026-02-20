import React from 'react'
import { Link } from 'react-router-dom'
export default function EmptyWishlist() {
  return (
        <section className='min-h-lvh text-center flex items-center justify-center'>
        <div>
            <i class="fa-light fa-heart text-5xl mb-5"></i>
            <h1 className='text-4xl font-bold mb-5'>Your Wishlist is Empty</h1>
            <p className='mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, atque!</p>
            <Link to={"/"} className='bg-main py-3 px-10 text-lg rounded-md text-white font-semibold'></Link>
        </div>

    </section>

  )
}
