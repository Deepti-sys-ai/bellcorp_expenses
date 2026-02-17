const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    notes: { type: String },
    userId: { type: String, required: true } // This links the expense to a specific user
});

module.exports = mongoose.model('Transaction', TransactionSchema);