import { configureStore } from "@reduxjs/toolkit";
import productSlice from './productSlice'
import cartSlice from './cartSlice'
// export const myStore=configureStore({reducer:{MR: managerSlice}})
const myStore = configureStore({
    reducer: {
       products: productSlice,
        cart: cartSlice
    }
})


export default myStore    