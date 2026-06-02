import { createSlice } from "@reduxjs/toolkit"


const productSlice=createSlice({
    name:'productSlice',
    initialState:{
        products:[]
    },
    reducers:{
        setProducts(state,action){
            state.products=action.payload
        }
    }

})
export const {setProducts}=productSlice.actions
export default productSlice.reducer