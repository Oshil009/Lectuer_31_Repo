const userModel = require("../models/userSchema")
const bcrypt = require("bcrypt");
const getAllUsers = (req, res) => {
    userModel.find({}).populate("allTodo").then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        res.status(400).json({ error: err.message })
    })
};

const createUser = (req, res) => {
    const { email, password } = req.body;
    const newUser = new userModel({
        email, password
    });
    newUser.save().then((result) => {
        res.json(result)
    }).catch((err) => {
        if (err.keyPattern) {
            return res.status(409).json({
                success: false,
                message: "The email already exists"
            })
        }
        res.json(err.message)
    })
}
const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "The email doesn't exist",
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            res.status(200).json({
                success: true,
                message: "Valid login credentials",
                userId: user._id 
            });
        } else {
            res.status(403).json({
                success: false,
                message: "The password you’ve entered is incorrect",
            });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
module.exports = { getAllUsers, createUser, login };