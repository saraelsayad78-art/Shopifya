import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Register from './Components/Register/Register'
import Login from './Components/Login/Login'
import ForgotPassword from './Components/ForgotPassword/ForgotPassword'
import Home from './Components/Home/Home'
import Cart from './Components/Cart/Cart'
import Wishlist from './Components/Wishlist/Wishlist'
import NotFound from './Components/NotFound/NotFound'
import Products from './Components/Products/Products'
import MyOrders from './Components/MyOrders/MyOrders'
import TokenContextProvider,{ TokenContext } from './Context/UserTokenContext/UserTokenContext'
import ProductDetails from './Components/ProductDetails/ProductDetails'
import CartContextProvider from './Context/CartContext/CartContext'
import { Toaster } from 'react-hot-toast';
import Checkout from './Components/Checkout/Checkout'
import WishlistContextProvider from './Context/WishlistContext/WishlistContext'

function App() {
  let x = createBrowserRouter([
    {path:"",element:<Layout></Layout>,children:[
      {path:"register",element:<Register></Register>},
      {path:"login",element:<Login></Login>},
      {path:"forgot-password",element:<ForgotPassword></ForgotPassword>},
      {path:"home",element:<ProtectedRoute><Home></Home></ProtectedRoute>},
      {index:true,element:<ProtectedRoute><Home></Home></ProtectedRoute>},
      {path:"products",element:<ProtectedRoute><Products></Products></ProtectedRoute>},
      {path:"product-details/:id/categoryID",element:<ProtectedRoute><ProductDetails></ProductDetails></ProtectedRoute>},
      {path:"cart",element:<ProtectedRoute><Cart></Cart></ProtectedRoute>},
      {path:"checkout",element:<ProtectedRoute><Checkout></Checkout></ProtectedRoute>},
      {path:"wishlist",element:<ProtectedRoute><Wishlist></Wishlist></ProtectedRoute>},
      {path:"allorders",element:<ProtectedRoute><MyOrders></MyOrders></ProtectedRoute>},
      {path:"*",element:<NotFound></NotFound>},
    ]}

  ])

  return (
    <>
    <TokenContextProvider>
      <WishlistContextProvider>
         <CartContextProvider>
        <RouterProvider router={x}></RouterProvider>
        <Toaster />
      </CartContextProvider>
      </WishlistContextProvider>
      </TokenContextProvider>
    
  

    </>
  )
}

export default App
