import React, {createContext, useContext, useReducer} from "react";
import { cartReducer } from "../reducer/CartReducer";

const initialValue = {
    "total" : 0,
    "name": "",
    "cartList" : []
}

const cartContext  = createContext(initialValue);

export const CartProvider = ({children})=>{

    const value = {
        "total" : 90,
        "name" : "Moushree",
        "cartList" : []
    }
    return (
        <cartContext.Provider value={value}>
            {children}
        </cartContext.Provider>
    )
}

export const useCartContext = ()=>{
    const context = useContext(cartContext)
    return context
}