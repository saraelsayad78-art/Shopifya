import { useFormik } from 'formik';
import React, { useContext, useEffect, useState } from 'react'
import {CartContext} from "../../Context/CartContext"
import axios from 'axios';
export default function Checkout() {
    const[paymentType,setPaymentType]=useState("cash")
    const[isLoading,setIsLoading]=useState("false")
    const[cartId,setCartId]=useState("")
    let{getUsercart}=useContext(CartContext);


      function getCart() {
        setIsLoading(true);
        getUsercart()
      .then(({ data }) => {
       console.log(data);
       setCartId(data.cartId)
       
      })
      .catch((err) => {
        console.log(err);
      }).finally(()=>{
        setIsLoading(false);
      })
      }
      useEffect(()=>{
        getCart();

      },[])
    function handleChangePaymentType(e) 
    {
        console.log(e.target.value);
        setPaymentType(e.target.value)
    }
    function handlePayment(values)
    {
        console.log(values);
        if (paymentType=="cash") 
        {
            axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,{values},{
                headers:{
                    token:localStorage.getItem("userToken")
                }
            }).then(({data})=>{
                console.log(data);
                toast.success(data.status)
            }).catch(err=>{
                console.log(err);
                
            })
        }else if(paymentType=="online")
        {
            axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5173`,{values},{
                headers:{
                    token:localStorage.getItem("userToken")
                }
            })
            .then(({data})=>{
                console.log(data);
                window.location.href=data.session.url
                
            })

        }
        
    }
    let formik =useFormik({
        initialValues:{
            shippingAddress:{
                details:"",
                phone:"",
                city:""
            }
        },
        onSubmit:handlePayment
    })

  return (
    <section>
      <div className=" myContainer my-10">
        <h1 className='text-4xl mb-5 font-bold'>Checkout</h1>
        <div className='shadow bg-white border p-7 rounded-lg'>
            <h2 className='text-2xl'><i className="fa-light fa-location-dot text-main"></i>Shipping Information</h2>
            <from action="" className="my-5" onSubmit={formik.handleSubmit}>
                <div className='flex gap-5'>
               <div className="mb-5 w-full">
               <label htmlFor="fName" className="block mb-2 text-sm font-medium text-gray-900 ">First Name</label>
               <input name='fName'type="text" id="fName" className="bg-gray-50 border border-gray-300
                text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
              </div>   
              <div className="mb-5 w-full">
               <label htmlFor="lName" className="block mb-2 text-sm font-medium text-gray-900 ">Last Name</label>
               <input  name='lName' type="text" id="lName" className="bg-gray-50 border border-gray-300
                text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
              </div>
              <div className="mb-5 w-full">
               <label htmlFor="city" className="block mb-2 text-sm font-medium text-gray-900 ">City</label>
               <input onChange={formik.handleChange} onBlur={formik.handleBlur} name='city' type="text" id="city" className="bg-gray-50 border border-gray-300
                text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
              </div>
              <div className="mb-5 w-full">
               <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 ">phone</label>
               <input onChange={formik.handleChange} onBlur={formik.handleBlur} name='phone' type="text" id="phone" className="bg-gray-50 border border-gray-300
                text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
              </div>
              <div className="mb-5 w-full">
               <label htmlFor="address" className="block mb-2 text-sm font-medium text-gray-900 ">Address</label>
               <input name='address' type="text" id="address" className="bg-gray-50 border border-gray-300
                text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
              </div>
              <div className="mb-5 w-full">
               <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900 ">Details</label>
               <textarea onChange={formik.handleChange} onBlur={formik.handleBlur} name='details'className='w-full h-[150px] rounded-lg border-2 bg-gray-50 border border-gray-300' id=''></textarea>

              </div>

            
                
                </div>
                    <h3 className='text-xl font-semibold mb-3'>Payment</h3>
                    <div className='mb-5'>
                        <div>
                            <input defaultChecked value={"cash"} onChange={handleChangePaymentType} type='radio' name='cash'id='cash' className='me-1'/>
                            <label htmlFor='cash'>Cash on delivery</label>
                        </div>
                        <div>
                            <input value={"online"} onChange={handleChangePaymentType} type='radio' name='online'id='online' className='me-1'/>
                            <label htmlFor='online'>Online payment</label>
                        </div>
                       
                    </div>
                    <button type='submit' className={`w-full bg-main py-4 ${! isLoading?'cursor-pointer':''} text-white text-lg font-semibold rounded-lg`}>

                    </button>
            </from>
        </div>
        </div>

    </section>
  )
}
