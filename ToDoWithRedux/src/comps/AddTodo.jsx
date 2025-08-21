import {React, useState} from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice';

function AddTodo() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const AddTodoHandler = (e) => {
    e.preventDefault();
    /* if (input.trim() === '') return; // Prevent adding empty todos */
    dispatch(addTodo(input));
    setInput('');
    }
  return (
    
    <div className=' bg-white/30 pt-2 m-auto mt-4 rounded-full h-10 w-72 border border-white '>
    <form onSubmit={AddTodoHandler}>
      <input 
        type="text" 
        value={input} 
        className='bg-transparent text-white'
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Add a new todo" 
      />
      <button type="submit"className=' h-full w-12 text-green-600 rounded-full bg-white'>Add </button>
      </form>
      </div>
      
  )
}

export default AddTodo