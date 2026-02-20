import React, { useContext, useEffect, useState } from 'react'
import { WishlistContext } from "../context/WishlistContext";
import { Link } from 'react-router-dom';
export default function Wishlist() {
  let{getUserWishlist,removeFromWishlist}=useContext(WishlistContext);
  const[wishlist,setWishlist]=useState([]);
  const[isLoading,setIsLoading]=useState(false);
  function getWishlist() 
  {
    setIsLoading(true);
    getUserWishlist()
    .then(({data})=>{
      console.log(data);
      setWishlist(data.data);
    })
    .catch((err)=>{
      console.log(err);
      
    }).finally(()=>{
      setIsLoading(false);
    })
  }
  function removeWishlistItem(productId) 
  {
    removeFromWishlist(productId)
    .then(({data})=>{
      console.log(data);
      setWishlist(data.data);
    })
    .catch((err)=>{
      console.log(err);
      
    })
  }
  useEffect(()=>{
    getWishlist();
  },[]);
  
  return (
    
  <section className="min-h-screen myContainer py-10">
    <h1 className="text-3xl font-bold mb-8"><i class="fa-regular fa-heart text-red-600"></i>My Wishlist </h1>
    <p className='font-medium'>3 saved items</p>
    {isLoading ? (
      <Spinner />
    ) : wishlist.length === 0 ? (
      <EmptyCart message="Your wishlist is empty!" />
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow-md p-4 flex flex-col items-center"
          >
            
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-40 h-40 object-contain mb-4"
            />

            
            <h2 className="text-lg font-semibold mb-2 text-center">
              {product.title}
            </h2>

            
            <p className="text-green-600 font-bold text-lg mb-4">
              {product.price} EGP
            </p>

            
            <div className="flex gap-4 items-center">
              
            <button onClick={() => removeWishlistItem(product.id)}     
           className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                Remove
            </button>
              <button
                onClick={() => addToCart(product.id)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                <i class="fa-regular fa-cart-shopping"></i>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
);
}