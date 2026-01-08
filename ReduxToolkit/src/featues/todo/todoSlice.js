import {createSlice,nanoid} from "@reduxjs/toolkit";
//createSlice is a helper from Redux Toolkit that bundles everything for one feature (aka “slice” of state):
const initialState = {
    //store has an initial state it can contain anything here we created object todos
    //start by asking: What data do I need to store? That defines your initialState
    todos:[{id:1,text:'Hello'}],
};

//slice is a bigger version of a reducer
//reducer is a functionality

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(), 
                //In Redux, every action is an object: { type: string, payload?: any }
                text: action.payload
            }
            state.todos.push(todo)
            //“When I dispatch addTodo, I’ll send the text in payload. Reducer creates a new todo with nanoid and adds it to the list.”
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
        },
    }
})

export const {addTodo, removeTodo} = todoSlice.actions

export default todoSlice.reducer