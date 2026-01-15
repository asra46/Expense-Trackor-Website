import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./DashboardStyle.css";

const RecentTransactions = () => {

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {

    // get income + expense from local storage
    const income = JSON.parse(localStorage.getItem("IncomeList")) || [];
    const expense = JSON.parse(localStorage.getItem("ExpenseList")) || [];

    // tag each type
    const incomeWithType = income.map(item => ({
      ...item,
      type: "Income"
    }));

    const expenseWithType = expense.map(item => ({
      ...item,
      type: "Expense"
    }));

    // merge both
    const combined = [...incomeWithType, ...expenseWithType];

    // sort by date (latest first)
    combined.sort((a, b) => new Date(b.date) - new Date(a.date));

    // save
    setTransactions(combined);

  }, []);

  return (
    <div className="transactions-card shadow-sm">

      <div className="transactions-header">
        <h3 className="fw-bolder">Recent Transactions</h3>
        <NavLink to="/transaction" className="view-all-btn">
          View All
        </NavLink>
      </div>

      <div className="transactions-table">

        <div className="table-row table-head">
          <span>Date</span>
          <span>Title</span>
          <span>Type</span>
          <span className="amount">Amount</span>
        </div>

        {transactions.length === 0 && (
          <p className="p-3 text-muted">No transactions yet</p>
        )}

        {transactions.slice(0, 5).map((t, i) => (
          <div className="table-row" key={i}>
            <span>{t.date}</span>
            <span>{t.category}</span>

            <span className={t.type === "Income" ? "income" : "expense"}>
              {t.type}
            </span>

            <span className={`amount ${t.type === "Income" ? "income" : "expense"}`}>
              {t.type === "Income" ? "+" : "-"} Rs {t.amount}
            </span>
          </div>
        ))}

      </div>




      
    </div>
  );
};

export default RecentTransactions;
