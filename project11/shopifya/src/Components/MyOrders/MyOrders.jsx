import React, { useEffect, useState } from 'react'
import { jwtDecode } from "jwt-decode";
import axios from 'axios';

export default function MyOrders() {

  const token =localStorage.getItem("userToken");
  const user = jwtDecode(token);

  const [userId,setUserId]=useState(user.id);
  const [orders,setOrders]=useState([]);


  function getOrders()
  {
    axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
    .then(({data})=>{
      console.log(data[data.length-1]);
      setOrders(data[data.length-1]);
    }).catch(err=>{
      console.log(err);
      

    })
  }
  useEffect(()=>{
    getOrders();
  },[])

  return (
    <section>
      <div className='myContainer py-10'>
        <div>
          <h2 className='text-3xl font-bold mb-3'>My Orders</h2>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div className='my-8 border shadow p-5 rounded-lg'>
          <div className='flex justify-between items-center'>
            <h3 className='text-3xl'>order#{orders.id}</h3>
            <div>
              <p>${orders.totalPrice}</p>
              <p>{orders.cartItem?.length}items</p>
            </div>
          </div>
          <div>
            {orders.cartItem?.map(item=>
              <div className='flex justify-between items-center py-8'>
                <div className='flex gap-3'>
                  <div>
                    <img className='w-[80px]' src={item.product.imageCover} alt={item.product.title}/>
                  </div>
                  <div>
                    <p className='font-bold'>{item.product.title}</p>
                    <p className='text-gray-600'>Quantitiy:{item.count} x ${item.price}</p>
                  </div>
                </div>
                <div>
                  <p className='font-bold'>${item.price}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}