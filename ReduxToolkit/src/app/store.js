import {configureStore} from '@reduxjs/toolkit';
//“Instead of writing a lot of setup code for Redux, I’ll just use configureStore which gives me a ready-made store with best practices.”
import todoReducer from '../featues/todo/todoSlice';
//“I need to give Redux my slice reducer, so it knows how to update that part of the state.”
export const store = configureStore({
    reducer: todoReducer
})
//we have wrote functionality in the todoSlice