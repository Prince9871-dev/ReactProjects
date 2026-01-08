import { createContext } from "react";
import { useContext } from "react";

export const TodoContext = createContext({
    // it is similar like theme: dark 
    // functionality is being written in app.jsx
    todos: [{
        id: 1,
        todoText: "Todo msg",
        completed: false
    }],
    // we only have method and values in this context
    // we will take values from here only
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleTodo: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

// custom hook
export const useTodo = () => {
    return useContext(TodoContext);
};
