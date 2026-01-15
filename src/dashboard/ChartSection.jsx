import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const ChartSection = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const income = JSON.parse(localStorage.getItem("IncomeList")) || [];
    const expense = JSON.parse(localStorage.getItem("ExpenseList")) || [];

    // group by title/category
    const grouped = {};

    // income records
    income.forEach(item => {
      const title = item.category || item.title;

      if (!grouped[title]) {
        grouped[title] = { title, income: 0, expense: 0 };
      }

      grouped[title].income += Number(item.amount);
    });

    // expense records
    expense.forEach(item => {
      const title = item.category || item.title;

      if (!grouped[title]) {
        grouped[title] = { title, income: 0, expense: 0 };
      }

      grouped[title].expense += Number(item.amount);
    });

    setChartData(Object.values(grouped));
  }, []);

  return (
    <div className="chart-section shadow-sm mt-5 mb-5 p-5">
      <h3>Income vs Expense</h3>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          {/* X axis will show titles */}
          <XAxis dataKey="title" />

          {/* Y axis shows amount */}
          <YAxis />

          <Tooltip />

          {/* Income bar */}
          <Bar dataKey="income" fill="#105187" />

          {/* Expense bar */}
          <Bar dataKey="expense" fill="#105187" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartSection;
