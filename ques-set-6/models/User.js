const mongoose = require("mongoose");
const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
    age: {
        type: Number,
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    monthlyIncome: {
        type: Number
    },
    address: {
        location: String
    }
});

// passport plugin
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);