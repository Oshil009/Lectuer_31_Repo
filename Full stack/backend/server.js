const express = require("express");
const app = express();
//Cross-Origin Resource Sharing
const cors=require("cors")
const db = require("./models/db");
app.use(cors())
app.use(express.json());

const todoRouter=require("./routers/todo")
app.use("/todos",todoRouter)
const PORT = 5000;













app.listen(PORT, () => {
  console.log(`Example application listening at http://localhost:${PORT}`);
});