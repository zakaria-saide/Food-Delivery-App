import { createContext,useState,useEffect } from "react";
import { food_list } from "../assets/assets";

 export const StoreContext = createContext(null)

 const StoreContextProvider = (props) => {

    const [cartItems,setCartItems] = useState({})
    
    useEffect(()=>{
        console.log(cartItems)
    },[cartItems])

    const addToCart = (itemId) => {
        if(!cartItems[itemId]){
            setCartItems(prev=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems(prev=>({...prev,[itemId]:prev[itemId]+1}))
        }
    }

    const removeFromCart = (itemId) =>{
        setCartItems(prev => ({...prev,[itemId]:prev[itemId]-1}))
    }

    const getTotalCartAmount = () => {
        let TotalAmount = 0;
        for ( const item in cartItems ){
            if(cartItems[item]>0){
                let itemInfo = food_list.find(prd => prd._id === item)
                TotalAmount += itemInfo.price*cartItems[item]
            }
        }
        return TotalAmount;
    }

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount
    }
    return (
    <StoreContext.Provider value={contextValue}>
        {props.children}
    </StoreContext.Provider>
    )
 }

 export default StoreContextProvider;