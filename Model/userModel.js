const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    firstName: {type: String, default: ""},
    lastName: {type: String, default: ""},

    email: {type: String, require: true},
    password: {type: String, require: true},

    location: {type: String, default: ""},
    phoneNumber: {type: String, default: ""},


})

const User = new mongoose.model("User", userSchema)

module.exports = User