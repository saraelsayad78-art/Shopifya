import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TokenContext } from '../../Context/UserTokenContext/UserTokenContext'
export default function Navbar() {
     const {userToken,setUserToken}=useContext(TokenContext)
     const navigate=useNavigate();


     function handleLogout() 
     {
      localStorage.removeItem("userToken");
      setUserToken("null");
      navigate("/login")
     }
  
  return (
    <nav className="shadow py-5">
      <div className="w-[90%] flex justify-between">
        <div className="flex items-center gap-10">
          <Link className="text-main text-2xl font-bold" to={"/"}>Shopifya</Link>
          {userToken?  <ul className="flex justify-center gap-5">
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
          </ul>:null}
        
        </div>

        <div className="flex items-center gap-8 max-md:hidden">
          {userToken?<>
          <Link to={"/wishlist"}>
            <i className="fa-regular fa-heart text-xl"></i>
          </Link>
          <Link to={"/cart"}>
            <i className="fa-solid fa-cart-shopping text-xl"></i>
          </Link>
          </>:null}
          {userToken?<button onClick={handleLogout} className="btn" to="/login">Logout</button>
          :<Link className="btn" to="/login">Sign In</Link>}

        </div>
      </div>
    </nav>
  )
}
