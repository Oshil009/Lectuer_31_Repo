const todoModel = require("../models/todoSchema");

const createTodo = async (req, res) => {
    try {
        const { task } = req.body;
        const newTodo = new todoModel({ task });
        const saved = await newTodo.save();
        res.status(201).json({
            success: true,
            message: "new todo has been created",
            result: saved,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "server error",
            result: err.message,
        });
    }
};

const getAllTodos = async (req, res) => {
    try {
        const todos = await todoModel.find({});
        res.status(200).json({
            success: true,
            message: "All todos",
            result: todos,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "server error",
            result: err.message,
        });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await todoModel.findByIdAndDelete(id);
        res.json({
            success: true,
            message: "todo has been deleted",
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "server error",
            result: err.message,
        });
    }
};
const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTodo = await todoModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );
        res.json({
            success: true,
            message: "todo has been updated",
            result: updatedTodo,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "server error",
            result: err.message,
        });
    }
};
module.exports = { createTodo, getAllTodos, deleteTodo, updateTodo };