import React, { useState } from 'react';
import './index.css';
import { addTransaction } from './firebaseClient';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');

  const handleAdd = async () => {
    const tx = { amount: parseFloat(amount), date: new Date().toISOString() };
    setTransactions([...transactions, tx]);
    setAmount('');
    await addTransaction(tx);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">SmartBudget India</h1>
      <input
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="Enter amount"
        className="border p-2 m-2"
      />
      <button onClick={handleAdd} className="bg-blue-500 text-white p-2 rounded">
        Add Transaction
      </button>
      <ul>
        {transactions.map((t, i) => (
          <li key={i}>₹{t.amount} - {t.date}</li>
        ))}
      </ul>
    </div>
  );
}
