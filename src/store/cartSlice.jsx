const { createSlice } = require("@reduxjs/toolkit");

const CartSlice = createSlice({
    name:"cart",
    initialState:{
        cartList: [],
        total:0
    },
    reducers: {
        add(state, action){

        },
        remove(state, action){

        }
    }
})

export const {add, remove} = CartSlice.actions;
export const cartReducer = CartSlice.reducer;