import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

export default function Layout() {
  return ( 
  <>
  <div className='flex flex-col min-h-screen'>
      <Navbar></Navbar>
  </div>
  <div className='flex-1'>
      <Outlet></Outlet>
  </div>
  <div>
      <Footer></Footer>
  </div>
  </>

  )
}
