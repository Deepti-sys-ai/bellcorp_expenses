const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 1. Transaction Schema
const TransactionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    userId: { type: String, required: true }
});

const Transaction = mongoose.model('Transaction', TransactionSchema);

// 2. API Routes
app.post('/api/transactions', async (req, res) => {
    try {
        const newTx = new Transaction(req.body);
        await newTx.save();
        res.status(201).send(newTx);
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
});

app.get('/api/transactions/:userId', async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.params.userId });
        res.send(transactions);
    } catch (e) {
        res.status(500).send({ error: e.message });
    }
});

// 3. Database Connection & Server Start
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bellcorp';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log(" Bellcorp Database Connected");
        app.listen(5000, () => console.log(" Server running on port 5000"));
    })
    .catch(err => {
        console.error(" MongoDB Connection Error!");
        console.error("Check if MongoDB Service is RUNNING in Windows Services.");
        console.error("Error Details:", err.message);
    });