import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState: {
        carts: [],
        sumPrice: 0,
        numOfItems: 0
    },
    reducers: {
        setCart(state, action) {
            const existingProduct = state.carts.find(c => c.id === action.payload.id);
            const price = Number(action.payload.price);

            if (!isNaN(price)) {
                if (!existingProduct) {
                    state.carts.push({ ...action.payload, amount: 1 });
                    state.numOfItems++;
                    state.sumPrice += price;
                    alert(`${action.payload.name} נוסף לסל`);
                } else {
                    alert(`${action.payload.name} כבר קיים בסל, ניתן להגדיל את הכמות בסל הקניות`);
                }
            } else {
                console.error("מחיר לא תקין:", action.payload.price);
            }
        },
        removeCart(state, action) {
            const itemToRemove = state.carts.find(x => x.id === action.payload.id);
            if (itemToRemove) {
                state.carts = state.carts.filter(x => x.id !== action.payload.id);
                state.numOfItems -= itemToRemove.amount;
                state.sumPrice -= itemToRemove.price * itemToRemove.amount;
            }
            alert("המוצר הוסר מהסל");
        },
        updateAmount(state, action) {
            const product = state.carts.find(i => i.id === action.payload.id);
            if (product) {
                product.amount = action.payload.amount;
            }
        },
        updateNumItems(state, action) {
            state.numOfItems += 1;
            state.sumPrice += action.payload.price;
        },
        reduceNumItems(state, action) {
            state.numOfItems -= 1;
            state.sumPrice -= action.payload.price;
        }
    }
});

export const { setCart, removeCart, updateAmount, updateNumItems, reduceNumItems } = cartSlice.actions;
export default cartSlice.reducer;

