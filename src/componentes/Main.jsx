import React, { useState } from "react";
import Transaccion from "./Transaccion";
import Historial from "./Historial";

const Main = () => {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        text: text.trim(),
        amount: Number(amount),
      },
    ]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const total = transactions.reduce((acc, item) => acc + item.amount, 0);
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4 md:p-8 antialiased">
      <div className="w-full max-w-md md:max-w-4xl bg-white rounded-3xl md:shadow-2xl md:border border-slate-100 flex flex-col p-6 md:p-8">
        <div className="text-center md:flex md:justify-between md:items-center pb-4 md:border-b border-gray-100">
          <div className="flex items-center justify-center gap-3">
            <div className="w-9 h-9 bg-[#f25c22] rounded-xl hidden md:flex items-center justify-center shadow-sm">
              <div className="w-4 h-3 border-2 border-white rounded-sm relative after:content-[''] after:absolute after:w-1 after:h-1 after:bg-white after:right-0.5 after:top-0.5"></div>
            </div>
            <h1 className="text-2xl font-black text-[#1e293b] md:text-xl md:font-bold">
              React Wallet
            </h1>
          </div>
          <button className="hidden md:block text-gray-400 hover:text-gray-600 transition-colors text-xl font-light">
            ⚙
          </button>
        </div>

        <div className="text-center my-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            TU BALANCE
          </p>
          <p className="text-5xl font-black text-[#0f172a]">
            ${total.toFixed(2)}
          </p>

          <div className="flex justify-center gap-12 mt-6 text-center">
            <div>
              <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                INCOME
              </p>
              <p className="text-lg font-bold text-[#10b981]">
                +{`$${income.toFixed(2)}`}
              </p>
            </div>
            <div className="border-r border-gray-200"></div>
            <div>
              <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                EXPENSE
              </p>
              <p className="text-lg font-bold text-[#ef4444]">
                -${Math.abs(expense).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
          <Transaccion
            text={text}
            amount={amount}
            setText={setText}
            setAmount={setAmount}
            addTransaction={addTransaction}
          />
          <Historial
            lista={transactions}
            deleteTransaction={deleteTransaction}
          />
        </main>

        <footer className="text-center text-[11px] font-semibold text-gray-400 pt-8 tracking-wider hidden md:block">
          REACT WALLET • DESKTOP EDITION • 2024
        </footer>
      </div>
    </div>
  );
};

export default Main;
