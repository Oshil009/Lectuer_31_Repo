import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CreateTodos from './CreateTodos';
import { useNavigate } from 'react-router-dom';
import '../App.css';
const API_URL = "http://localhost:5000/users";
const TodosList = ({ setIsLogin }) => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();
    const getAllData = async () => {
        try {
            setLoading(true);
            const userId = localStorage.getItem("userId");
            const result = await axios.post(`${API_URL}/getAllTodo`, {
                userId: userId
            });
            setTodos(result.data.result || []);
        } catch (err) {
            console.error("Error fetching todos:", err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        getAllData();
    }, []);
    const deleteTodo = async (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            await axios.delete(`${API_URL}/deleteTodo/${id}`, {
                data: { userId: userId }
            })
            getAllData();
        }
    };
    const toggleComplete = async (id, currentStatus) => {
        await axios?.put(`${API_URL}/updateTodo/${id}`, { completed: !currentStatus });
        getAllData();
    };
    const startEdit = (todo) => {
        setEditingId(todo?._id);
        setEditText(todo?.task);
    };
    const saveUpdate = async (id) => {
        await axios?.put(`${API_URL}/updateTodo/${id}`, { task: editText });
        setEditingId(null);
        getAllData();
    };
    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("token");
        setIsLogin(false);
        navigate("/login");
    };
    return (
        <div className="todo-container">
            <h2 className="todo-title">My Tasks</h2>
            <CreateTodos getAllData={getAllData} API_URL={API_URL} />
            <hr />
            {loading ? (
                <p style={{ textAlign: 'center', color: '#6b7280' }}>Loading tasks...</p>
            ) : (
                <ul className="todo-list">
                    {todos.map((todo) => (
                        <li key={todo?._id} className={`todo-item ${todo?.completed ? 'completed' : 'pending'}`}>
                            {editingId === todo?._id ? (
                                <input
                                    className="edit-input"
                                    value={editText}
                                    onChange={(e) => setEditText(e?.target?.value)}
                                    autoFocus
                                />
                            ) : (
                                <span
                                    className={`todo-text ${todo?.completed ? 'line-through' : ''}`}
                                    onClick={() => toggleComplete(todo?._id, todo?.completed)}
                                >
                                    {todo.task}
                                </span>
                            )}
                            <div className="btn-group">
                                <button
                                    onClick={() => toggleComplete(todo?._id, todo?.completed)}
                                    className="btn btn-status"
                                >
                                    {todo.completed ? <i className="fa fa-undo" aria-hidden="true"></i> : <i className="fa fa-check" aria-hidden="true"></i>}
                                </button>
                                {editingId === todo._id ? (
                                    <button onClick={() => saveUpdate(todo?._id)} className="btn btn-save"><i className="fa fa-floppy-o" aria-hidden="true"></i></button>
                                ) : (
                                    <button onClick={() => startEdit(todo)} className="btn btn-edit"><i className="fa fa-pencil" aria-hidden="true"></i></button>
                                )}
                                <button onClick={() => deleteTodo(todo?._id)} className="btn btn-delete"><i className="fa fa-trash-o" aria-hidden="true"></i></button>
                            </div>
                        </li>
                    ))}
                </ul>

            )}
            <div className="logout-container">
                <button className="btn-logout" onClick={handleLogout}>
                    <i className="fa fa-sign-out"></i> Logout
                </button>
            </div>
        </div>
    );
};

export default TodosList;