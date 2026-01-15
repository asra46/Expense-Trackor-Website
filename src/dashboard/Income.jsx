import React, { useState, useEffect } from "react";
import "./DashboardStyle.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Income = () => {
  // -------------------- STATES --------------------
  const [incomeList, setIncomeList] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // form fields
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  // -------------------- LOAD INCOME --------------------
  useEffect(() => {
    const savedIncome = JSON.parse(localStorage.getItem("incomeRecords")) || [];
    setIncomeList(savedIncome);
  }, []);

  // -------------------- SAVE INCOME --------------------
  const handleAddIncome = (e) => {
    e.preventDefault();

    const newIncome = {
      title: source,
      amount: Number(amount),
      date: date,
    };

    const updatedList = [...incomeList, newIncome];

    setIncomeList(updatedList);
    localStorage.setItem("incomeRecords", JSON.stringify(updatedList));

    // clear form
    setSource("");
    setAmount("");
    setDate("");
    setShowForm(false);
  };


  // -------------------- CHART DATA --------------------
  const chartData = incomeList.map((item) => ({
    month: item.date,
    income: item.amount,
  }));

  // -------------------- UI --------------------
  return (
    <div className="  main-content">

      {/* ---------- HEADER & BUTTON ---------- */}
      <div className="chart-section shadow mt-5 mb-5 p-5">
        <div className="chart-header">
          <div>
            <h2 className="fw-bold">Income Overview</h2>
            <p>Track your earnings over time</p>
          </div>

          <button
            className="btn btn-outline-primary fw-bold"
            onClick={() => setShowForm(true)}
          >
            + Add Income
          </button>
        </div>

        {/* ---------- CHART ---------- */}
        <div className="chart-container p-2 rounded-2">
          <ResponsiveContainer width="80%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" fill="#0d50ae" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ---------- INCOME LIST ---------- */}
      <div className="income p-5 shadow bg-white">
        <div className="d-flex justify-content-between">
          <h2 className=" text-primary fw-bold">Income Sources</h2>
        </div>

        <div className="income-list mt-4">
          {incomeList.length === 0 && <p>No income added yet 🙂</p>}

          {incomeList.map((item, i) => (
            <div className="income-item" key={i}>
              <div>
                <h4 className=" text-black">{item.title}</h4>
                <p className=" text-secondary  ">{item.date}</p>
              </div>
              <div className="amount">+ Rs {item.amount}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- POPUP FORM ---------- */}
      {showForm && (
        <div className="popup-overlay">
          <div className="popup-card shadow p-4 bg-white">

            <h4>Add Income</h4>

            <form onSubmit={handleAddIncome}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Income Source (Salary, Freelance...)"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                required
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <input
                type="date"
                className="form-control mb-3"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <button className="btn btn-primary w-100" type="submit">
                Save Income
              </button>

              <button
                className="btn btn-light w-100 mt-2"
                onClick={() => setShowForm(false)}
                type="button"
              >
                Cancel
              </button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};

export default Income;
