import { createContext, useEffect, useState } from "react";


export const TokenContext=createContext();
useEffect(()=>{
    if (localStorage.getItem("userToken") !=null) {
        setUserToken(localStorage.getItem("userToken"));
        
    }
},[])
export default function TokenContextProvider({childern}){
    const[userToken,setUserToken]=useState("");
    return<TokenContext.Provider value={{userToken,setUserToken}}>
        {childern}
    </TokenContext.Provider>
}