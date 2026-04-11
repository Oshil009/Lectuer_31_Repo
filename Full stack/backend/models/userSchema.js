const mongoose = require("mongoose");
const bcrypt = require("bcrypt")
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    allTodo: [{ type: mongoose.Schema.Types.ObjectId, ref: "Todo" }]
})

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next(); 
    this.email = this.email.toLowerCase();
    this.password = await bcrypt.hash(this.password,+process.env.SALT_ROUNDS);
    next();
});


module.exports = mongoose.model("User", userSchema)