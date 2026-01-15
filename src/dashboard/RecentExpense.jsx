import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const RecentExpense = () => {
  const [recentExpense, setRecentExpense] = useState([]);

  // Color palette for categories
  const COLORS = ["#4caf50", "#ff7043", "#42a5f5", "#ab47bc", "#ffa000", "#00bfa5", "#ff4081"];

  // Load expenses from localStorage
  useEffect(() => {
    const expenseList = JSON.parse(localStorage.getItem("ExpenseList")) || [];
    setRecentExpense(expenseList);
  }, []);

  // ---- Group expenses by category for chart ----
  const groupedData = recentExpense.reduce((acc, item) => {
    const category = item.category || "Expense";
    const amount = Number(item.amount) || 0;
    acc[category] = (acc[category] || 0) + amount;
    return acc;
  }, {});

  // Convert grouped data to recharts format
  const chartData = Object.keys(groupedData).map((key) => ({
    name: key,
    value: groupedData[key],
  }));

  return (
    <div className="recent-expense-wrapper mt-4" style={{ display: "flex", gap: "20px" }}>


        {/* ---------- PIE / DONUT CHART ---------- */}
      <div className="expense-chart bg-white shadow p-4 rounded-2" style={{ flex: 1 }}>
        <h3 className="mb-5">Expense Chart</h3>

        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* ---------- TABLE ---------- */}
      <div className="expense-table bg-white shadow p-4 rounded-2" style={{ flex: 1 }}>
        <h3 className="mb-3">Recent Expenses</h3>

        {recentExpense.length === 0 ? (
          <p>No expense added yet...</p>
        ) : (
          recentExpense.slice(0, 5).map((item, index) => (
            <div className="income-item d-flex justify-content-between mb-2" key={index}>
              <div>
                <h5>{item.category}</h5>
                <p className="text-secondary">{item.date}</p>
              </div>
              <div className="amount text-danger">- Rs {item.amount}</div>
            </div>
          ))
        )}
      </div>

    

    </div>
  );
};

export default RecentExpense;
