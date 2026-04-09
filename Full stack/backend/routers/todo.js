const express = require("express");
const todoRouter = express.Router();

const { createTodo, getAllTodos, deleteTodo, updateTodo } = require("../controllers/todo");

todoRouter.post("/", createTodo);
todoRouter.get("/", getAllTodos);
todoRouter.delete("/:id", deleteTodo);
todoRouter.put("/:id", updateTodo);

module.exports = todoRouter;