import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  let [counterL, setCounter] = useState(0)

let increaseValue = () => {
  setCounter(counterL + 1)
}

let decreaseValue = () => {
  if(counterL > 0)  setCounter(counterL - 1)
    else alert("Counter value cannot be less than 0")
}

  return (
    <>
      <h1>Counter Value: {counterL}</h1>
      <h2>Second Counter: {counterL}</h2>

<button onClick={increaseValue}> Increase Value: {counterL}</button>
<br/>
<button onClick={decreaseValue}> Decrease Value: {counterL}</button>
    </>
  )
}

export default App
