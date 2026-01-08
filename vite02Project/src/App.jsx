import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //hooks
  //it is same like initialising let but we want to display in ui so we use usestate
  let [counter, setCounter] = useState(15);
  //let counter = 15;

  //const addValue = function() { ... } we can also do this
  const addValue = () =>{
    console.log("value added",counter);
    counter += 1;
    setCounter(counter);
  }

  return (
    <>
    <h1>Chai aur React</h1>
    <h2>Counter : {counter}</h2>

    <button onClick={addValue}>Add value</button>
    <br></br>
    <button>Remove value</button>
    </>
    
  )
}

export default App
