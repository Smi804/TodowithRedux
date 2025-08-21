import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../features/todo/todoSlice';


function Todos() {
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();


  return (
    <>
        <div>Todos</div>
        {todos.map((todo)=>(
            <li className='bg-white/30 mb-6 border-white h-8 pt-1 text-white list-none w-72 m-auto ' key={todo.id} >
            {todo.title}
            <button className='text-black ml-28 bg-white rounded-md w-14 ' onClick={()=>dispatch(removeTodo(todo.id))}> Delete </button>
            </li>
        ))}

    
    
    </>
  )
}

export default Todos