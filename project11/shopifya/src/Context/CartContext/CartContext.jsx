import axios from "axios";
import { createContext } from "react";
import CartContext from "../../context/CartContext";

const CartContext=createContext();
export default function CartContextProvider ({children}) 
{

    let headers={token:localStorage.getItem("userToken")}
    function addUserCart(productId) 
    {
        return axios.post(`https://ecommerce.routemisr.com/api/v1/cart`,{productId},

        {
            headers
        }).then((res)=>{return res})
        .catch((err)=>err)
    }
    function getUserCart() 
    {
        return axios.get(`https://ecommerce.routemisr.com/api/v1/cart/}`,{
            headers
        }).then((res)=>{return res})
        .catch((err)=>err)
    }
    function removeUserCart(productId) 
    {
        return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart${productId}`,{
            headers
        }).then((res)=>{return res})
        .catch((err)=>err)
    }
    function updateUserCart(productId,_count) 
    {
        return axios.put(`https://ecommerce.routemisr.com/api/v1/cart${productId}`,{
            count:`${_count}`
         },{
            headers
        }).then((res)=>{return res})
        .catch((err)=>err)
    }0
    function clearUserCart() 
    {
        return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart`,{
            headers
        }).then((res)=>{return res})
        .catch((err)=>err)
    }


    return<CartContext.Provider value={{addUserCart,getUserCart,removeUserCart,updateUserCart,clearUserCart}}>
        {children}
    </CartContext.Provider>

}