import axios from 'axios';
import React, { useState } from 'react';
const CreateTodos = ({ getAllData, API_URL }) => {
    const [task, setTask] = useState("");
    const createNewTodo = async () => {
        const trimmed = task.trim();
        if (!trimmed) return;
        try {
            await axios?.post(API_URL, { task: trimmed });
            setTask("");
            getAllData();
        } catch (err) {
            console.log("Error creating todo:", err);
        }
    };
    return (
        <div style={{ display: 'flex', gap: '8px' }}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={task}
                onChange={(e) => setTask(e?.target?.value)}
                onKeyDown={(e) => e?.key === 'Enter' && createNewTodo()}
                style={{
                    flex: 1,
                    padding: '10px 14px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    outline: 'none',
                }}
            />
            <button
                onClick={createNewTodo}
                style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 18px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                }}
            >
                <i class="fa fa-plus" aria-hidden="true"></i> Add Todo
            </button>
        </div>
    );
};
export default CreateTodos;