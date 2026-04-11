import axios from 'axios';
import React, { useState } from 'react';
import "../App.css"
const CreateTodos = ({ getAllData, API_URL }) => {
    const [task, setTask] = useState("");
    const userId = localStorage.getItem("userId");
    const createNewTodo = async () => {
        const trimmed = task.trim();
        if (!trimmed) return;
        try {
            await axios?.post(`${API_URL}/createTodo`, { task: trimmed ,userId:userId});
            setTask("");
            getAllData();
        } catch (err) {
            console.log("Error creating todo:", err);
        }
    };
    return (
<div className="create-todo-container">
            <input
                type="text"
                className="todo-input"
                placeholder="What needs to be done?"
                value={task}
                onChange={(e) => setTask(e?.target?.value)}
                onKeyDown={(e) => e?.key === 'Enter' && createNewTodo()}
            />
            <button className="btn-add" onClick={createNewTodo}>
                <i className="fa fa-plus" aria-hidden="true"></i> Add Todo
            </button>
        </div>
    );
};
export default CreateTodos;