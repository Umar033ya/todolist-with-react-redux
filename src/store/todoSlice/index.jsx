import {createSlice} from '@reduxjs/toolkit'
import {message} from 'antd'
const todoSlice = createSlice({
    initialState:{
       list:[],
    },
    name:'todo',
    reducers:{
        addTodo:(state, action)=>{
           state.list = [action.payload, ...state.list];
           message.success('Todo added successfully')
        },
        deleteTodo:(state, action)=>{
           state.list = state.list.filter((item) => item.id !== action.payload);
           message.success('Todo deleted successfully')
        },
        checkTodo:(state, action)=>{
            state.list = state.list.map((item) => item.id === action.payload ? {...item, checked:!item.checked} : item);
            // message.success('Todo checked successfully')
            state.list = state.list.sort((a,b) => a.checked - b.checked)
        },
        saveTodo:(state, action)=>{
           state.list = state.list.map((item) => item.id === action.payload.id ? {...item, title:action.payload.title} : item)
              message.success('Todo edited successfully')
        }
    }
})

export const{addTodo, deleteTodo, checkTodo, saveTodo} = todoSlice.actions
export default todoSlice.reducer