import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";

export const store = configureStore({
    //only one reducer will be there
    reducer:{
        auth : authSlice,
        //TODO: add more slices here for posts
    }
});

export default store;