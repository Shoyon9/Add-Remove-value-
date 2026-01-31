import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
let[counter,setCounter]=  useState(15)


  //let counter = 15

  const addvalue=()=>{
    console.log("value added",counter);
    counter=counter +1
    setCounter(counter)
  }
  const removeValue=()=>{
     console.log("value remove",counter);
     counter=counter -1
    setCounter(counter )
  }
  const resetValue=()=>{
    //counter =counter 0
    setCounter(0)
  }

  return (
    <>
     
      <h1>Thats my first project</h1>
      <h2>Counter value : {counter}</h2>

      <button
      onClick={addvalue}>Add value</button>
      <br />
      <button
      onClick={removeValue}>Remove value</button>
      <br />
      <button onClick={resetValue}>Reset</button>
          
    </>
  )
}

export default App


