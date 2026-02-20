import React, { useState } from 'react'
import { Link } from 'react-router-dom';
export default function ForgotPassword() {
  const[email,setEmail]=useState("");

  function handleSubmit(e) 
  {
    console.log("Reset link sent to:", email);
  }


  return (
   <div className='flex items-center justify-center min-h-screen bg-gray-50'>
    <div className='w-full max-w-md text-center'>
      <h1 className='text-2xl font-bold text-main mb-2'>Shopifya</h1>
      <h2 className='text-xl font-semibold mb-1'>Forgot your password</h2>
      <p className='text-gray-600 mb-6'>Enter your email address and we'll send you instructions to
       reset your password.</p>
      <div className='bg-white p-6 rounded-lg shadow-sm border'>
        <div className='mb-4 text-left'>
          <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>Email address</label>
          <input type='email' placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}
          className='w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-main' required />
        </div>
        <button type='button' onClick={handleSubmit} className='w-full bg-main text-white py-2 rounded-md transition'>
          Send Reset Instructions
        </button>
        <div className='mt-4'>
          <Link to="/login" className='text-main text-sm hover:underline '><i class="fa-light fa-arrow-left"></i>Back to Sign in</Link>
        </div>
      </div>
    </div>
   </div>
  )
}
