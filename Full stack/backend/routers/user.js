const express=require("express")
const usersRouter=express.Router()
const {getAllUsers,createUser,login}=require("../controllers/user")
const { createTodo, getAllTodos, deleteTodo, updateTodo } = require("../controllers/todo");
usersRouter.get("/",getAllUsers)
usersRouter.post("/",createUser)
usersRouter.post("/login",login)
usersRouter.post("/createTodo", createTodo);
usersRouter.post("/getAllTodo", getAllTodos);
usersRouter.delete("/deleteTodo/:id", deleteTodo);
usersRouter.put("/updateTodo/:id", updateTodo);

module.exports=usersRouter