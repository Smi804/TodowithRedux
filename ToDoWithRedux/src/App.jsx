import { useState } from 'react'
import './App.css'
import AddTodo from './comps/AddTodo'
import Todos from './comps/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <h1 className='text-green-600 font-bold text-3xl font-mono' >Todo App with Redux</h1>
    <AddTodo/>
    <Todos/>

   </>
  )
}

export default App
