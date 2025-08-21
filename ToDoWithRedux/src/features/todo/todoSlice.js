import {createSlice,nanoid} from '@reduxjs/toolkit';


const initialState = {
    todos:[ {id:1,title:'Learn Redux',} ]
}

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            const newTodo = {
                id:nanoid(),
                title:action.payload,
        }
        state.todos.push(newTodo)
         },
         removeTodo:(state,action)=>{
            const id = action.payload;
            state.todos=state.todos.filter(todo=>todo.id!==id)
         },
         updateTodo:(state,action)=>{
            const {id,title} = action.payload;
            const ftodo=state.todos.find(todo=>todo.id===id);
            ftodo.title-title;
            state.todos=state.todos.map(todo=>todo.id===id?ftodo:todo)
         }

}
})

export const{addTodo,removeTodo,updateTodo} = todoSlice.actions;
export default todoSlice.reducer;
