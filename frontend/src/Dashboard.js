import React, { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext';
import AddExpense from './AddExpense';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    // MAIN QUERY: Fetches data and triggers automated output
    const fetchTransactions = async () => {
        if (!user?.uid) return;
        setLoading(true);
        try {
            // In Dashboard.js
            const res = await fetch(`http://localhost:5000/api/transactions/${user.uid}`);
            if (!res.ok) throw new Error("Backend connection failed");

            const data = await res.json();
            const safeData = Array.isArray(data) ? data : [];
            setTransactions(safeData);

            // 🚨 AUTOMATED POPUP OUTPUT
            if (safeData.length > 0) {
                window.alert(`✅ Bellcorp Query Success!\nFound ${safeData.length} records for UID: ${user.uid}`);
            }
        } catch (err) {
            console.error("Fetch Error:", err);
            window.alert("❌ Error: Could not connect to MongoDB server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.uid]);

    // EXPLORER VIEW: Filtering and Math Logic
    const total = transactions.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

    const filteredTransactions = transactions.filter(t =>
        (t.title?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (t.category?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Bellcorp Cloud Data...</div>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #004a99', paddingBottom: '10px' }}>
                <h1 style={{ color: '#004a99', margin: 0 }}>Bellcorp Tracker</h1>
                <button onClick={logout} style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
            </header>

            {/* SUMMARY CARD */}
            <div style={{ background: '#004a99', color: 'white', padding: '20px', borderRadius: '8px', margin: '20px 0', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h2 style={{ margin: 0, opacity: 0.9 }}>Total Expenses</h2>
                <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '10px 0' }}>${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p style={{ fontSize: '0.8rem' }}>Authenticated as: {user.email}</p>
            </div>

            <section style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
                <h3 style={{ marginTop: 0 }}>Add New Transaction</h3>
                <AddExpense onTransactionAdded={fetchTransactions} />
            </section>

            {/* SEARCH BAR (EXPLORER VIEW) */}
            <div style={{ marginBottom: '20px' }}>
                <label><strong>🔍 Search Explorer:</strong></label>
                <input
                    type="text"
                    placeholder="Filter by title or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '12px', marginTop: '10px', borderRadius: '4px', border: '1px solid #004a99', boxSizing: 'border-box' }}
                />
            </div>

            <h3>Transaction History</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {filteredTransactions.length > 0 ? (
                    filteredTransactions.map(t => (
                        <li key={t._id} style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderRadius: '4px', marginBottom: '5px' }}>
                            <div>
                                {/* Use Optional Chaining (?.) to prevent blank screen crashes */}
                                <strong style={{ fontSize: '1.1rem', color: '#333' }}>{t?.title || "Untitled Expense"}</strong>
                                <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                    {t?.category || "Uncategorized"} | {t?.date ? new Date(t.date).toLocaleDateString() : "No Date"}
                                </div>
                            </div>
                            {/* Force amount to a Number and provide a fallback of 0 */}
                            <span style={{ color: '#d9534f', fontWeight: 'bold', fontSize: '1.1rem' }}>
                                -${Number(t?.amount || 0).toFixed(2)}
                            </span>
                        </li>
                    ))
                ) : (
                    <p style={{ color: '#888', textAlign: 'center', padding: '20px', border: '1px dashed #ccc' }}>No transactions found for this search.</p>
                )}
            </ul>
        </div>
    );
};

export default Dashboard;