import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
const TodosList = () => {
    const [todos,setTodos]=useState([])
    useEffect(()=>{
        axios.get("http://localhost:5000/todos").then((result)=>{
            console.log(result.data.result);
            setTodos(result.data.result)
            
        }).catch((err)=>{
            console.log(err);
            
        })
    },[])
  return (
    <div>
        <ul>
            {todos&& todos.map((oneTodo,i)=>{
                return <li key={oneTodo._id}>{oneTodo.task}  {oneTodo.completed?"true":"false"}</li>
            })}
        </ul>
    </div>
  )
}

export default TodosList
// axios.delete(`http://localhost:5000/todos/${id}`)