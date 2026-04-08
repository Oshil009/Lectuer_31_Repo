import axios from 'axios';
import React, { useState } from 'react'

const CreateTodos = () => {
    const [task, setTask] = useState("")
    console.log(task);
    const createNewTodo = () => {
        axios.post("http://localhost:5000/todos", { task: task }).then((result) => {
            console.log(result);
            setTask("")
            
        }).catch((err) => {
            console.log(err);

        })
    }
    return (
        <div>
            <input type="text" placeholder='Enter Todo'
                onChange={(e) => {
                    setTask(e.target.value)

                }} value={task} />
            <button onClick={createNewTodo}>Add Todo</button>
        </div>
    )
}

export default CreateTodos