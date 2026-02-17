import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';

const AddExpense = ({ onTransactionAdded }) => {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newTransaction = {
            title,
            amount: parseFloat(amount),
            category,
            userId: user.uid // Links the expense to the logged-in Firebase user
        };

        try {
            // Sends the data to your MongoDB via the backend server
            const response = await fetch('http://localhost:5000/api/transactions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newTransaction),
            });

            if (response.ok) {
                // Clear the form and refresh the dashboard list
                setTitle('');
                setAmount('');
                onTransactionAdded();
            }
        } catch (error) {
            console.error("Error adding expense:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
                type="text"
                placeholder="Expense Title (e.g., Grocery)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Food">Food</option>
                <option value="Rent">Rent</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Utilities">Utilities</option>
            </select>
            <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', fontWeight: 'bold' }}>
                Save Expense
            </button>
        </form>
    );
};

export default AddExpense;