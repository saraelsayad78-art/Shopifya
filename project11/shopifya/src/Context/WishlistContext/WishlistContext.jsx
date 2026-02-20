import axios from "axios";
import { createContext } from "react";

const WishlistContext = createContext();

export default function WishlistContextProvider({ children }) {
  let headers = { token: localStorage.getItem("userToken") };

  function addToWishlist(productId) {
    return axios.post(`https://ecommerce.routemisr.com/api/v1/wishlist`,{ productId },
        { 
            headers 
        })
      .then((res) =>{return res})
      .catch((err) => err);
  }

  
  function getUserWishlist() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist`, { headers })
      .then((res)=>{return res})
      .catch((err) => err);
  }

  
  function removeFromWishlist(productId) {
    return axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
        { 
            headers 
        })
      .then((res)=>{return res})
      .catch((err) => err);
  }

  return (
    <WishlistContext.Provider
      value={{ addToWishlist, getUserWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
