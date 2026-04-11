const express = require("express");
const app = express();
require("dotenv").config()
//Cross-Origin Resource Sharing
const cors=require("cors")
const db = require("./models/db");
app.use(cors())
app.use(express.json());

const usersRouter=require("./routers/user")
app.use("/users",usersRouter)














app.listen(process.env.PORT, () => {
  console.log(`Example application listening at http://localhost:${process.env.PORT}`);
});