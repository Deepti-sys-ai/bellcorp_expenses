const fs = require('fs');
const mongoose = require('mongoose');
const csv = require('csv-parser'); // Run: npm install csv-parser

// 1. Connect to your DB (use your actual connection string from .env)
mongoose.connect('mongodb://localhost:27017/bellcorp_db');

// 2. Define how an expense looks
const ExpenseSchema = new mongoose.Schema({
    date: String,
    category: String,
    description: String,
    amount: Number,
    userid: String
});
const Expense = mongoose.model('Expense', ExpenseSchema);

// 3. Read and Insert
fs.createReadStream('expenses.csv')
    .pipe(csv())
    .on('data', async (row) => {
        // Add your specific userid here if it's not in the CSV file already
        row.userid = "h4K9CE6fateVhktX1IRTbaP7SCC3";
        await Expense.create(row);
    })
    .on('end', () => {
        console.log('✅ CSV file successfully processed and inserted!');
        process.exit();
    });