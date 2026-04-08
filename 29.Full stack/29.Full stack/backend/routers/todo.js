const express = require("express")
const todoRouter=express.Router();

const {createTodo,getAllTodos,deleteTodo}=require("../controllers/todo");
todoRouter.post("/",createTodo)
todoRouter.get("/",getAllTodos)
todoRouter.delete("/:id",deleteTodo)







module.exports=todoRouter