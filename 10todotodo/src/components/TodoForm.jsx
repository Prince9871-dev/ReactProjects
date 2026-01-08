import React, { useState } from 'react'
import { useTodo } from '../context';

function TodoForm(){
    const[todo,setTodo]=useState("");
    const {addTodo} = useTodo(); //since addtodo has objects

    const add = (e) =>{
        e.preventDefault();

        if(!todo) return;

        addTodo({todo,completed:false}); //todo:todo = todo and we have already set the id
       //When you type in the input box, todo state is storing what you typed.
       
        setTodo("");
    }


return (
      <form onSubmit={add}  className="flex">
          <input
              type="text"
              placeholder="Write Todo..."
              className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
          />
          <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
              Add
          </button>
      </form>
  );
}

export default TodoForm;