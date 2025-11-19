const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        trim: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    balance: {
        type: Number,
        required: true,
        default: 0
    },

    balanceAfter: {
        type: Number,
        required: true
    },

    balanceBefore: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        required: true,
        enum: ["card", "transfer", "wallet", "cash", "ussd", "bank"] 
    }
}, { timestamps: true });

module.exports = mongoose.model("Wallet", walletSchema);