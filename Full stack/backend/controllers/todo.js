const todoModel = require("../models/todoSchema");
const userModel = require("../models/userSchema")

const createTodo = async (req, res) => {
    try {
        const { task, userId } = req.body;
        const newTodo = new todoModel({ task });
        const saved = await newTodo.save();
        await userModel.findByIdAndUpdate(userId, { $push: { allTodo: saved._id } }, { new: true })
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
        const { userId } = req.body;
        const user = await userModel.findById(userId).populate("allTodo");
        res.status(200).json({
            success: true,
            message: "All todos",
            result: user.allTodo,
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
        const {userId}=req.body;
        await userModel.findByIdAndUpdate(userId,{$pull:{allTodo:id}},{ new: true })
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