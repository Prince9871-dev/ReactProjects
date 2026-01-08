import { useState, useEffect } from 'react'
import { TodoProvider } from './context'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    //we can also write oldArrays instead of prev
    //(prev) => ... — this is a function where prev is the current value of todos.
    //...todo — spreads the values like {title: ..., completed: ...} inside the new object.
    //...prev 	Keeps the old to-dos while adding the new one to the beginning.
    setTodos((prev) => [{id: Date.now(), ...todo}, ...prev] ) //todo is the new todo object being added
  }

  const updateTodo = (id, todo) => {
    //For each item (prevTodo) in the prev list
    //If the id matches, we replace it with the updated todo.
    setTodos((prev) => prev.map((eachVal) => (eachVal.id === id ? todo : eachVal )))
  }

  const deleteTodo = (id) => {
    //filter just filter out the id we mentioned and we will get the new one without that element
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id) => {
    //console.log(id);
    setTodos((prev) => 
    prev.map((prevTodo) => 
      //we will take the current vals and we will update the toggle part
      prevTodo.id === id ? { ...prevTodo, 
        completed: !prevTodo.completed } : prevTodo)) //mark the part untoggled
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if (todos && todos.length > 0) {
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleTodo}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */} 
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id}
                className='w-full'
              >
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
