import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./DashboardStyle.css"

// ----- DEFAULT GRAPH DUMMY DATA -----
const defaultGraphData = [
  { date: "3rd Jan", amount: 500 },
  { date: "4th Jan", amount: 300 },
  { date: "5th Jan", amount: 200 },
];

const Expense = () => {
  // popup state
  const [showForm, setShowForm] = useState(false);

  // form data
  const [data, setData] = useState({
    category: "",
    amount: "",
    date: "",
  });

  // expense list
  const [expenseList, setExpenseList] = useState([]);

  // error message
  const [error, setError] = useState("");

  // -------- LOAD SAVED DATA FROM LOCAL STORAGE --------
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("ExpenseList")) || [];
    setExpenseList(stored);
  }, []);

  // -------- HANDLE INPUT CHANGE --------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  // -------- HANDLE SAVE --------
  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!data.category || !data.amount || !data.date) {
      setError("All fields are required");
      return;
    }

    setError("");

    const newExpense = {
      category: data.category,
      amount: Number(data.amount),
      date: data.date,
    };

    // get old data
    const prev = JSON.parse(localStorage.getItem("ExpenseList")) || [];

    // update
    const updated = [...prev, newExpense];

    // save again
    localStorage.setItem("ExpenseList", JSON.stringify(updated));

    // update UI state
    setExpenseList(updated);

    // clear form + close popup
    setData({ category: "", amount: "", date: "" });
    setShowForm(false);
  };

  // -------- BUILD GRAPH DATA FROM EXPENSES --------
  const graphData =
    expenseList.length === 0
      ? defaultGraphData
      : expenseList.map((item) => ({
          date: item.date,
          amount: item.amount,
        }));

  return (
    <div className="main-content mt-4">

      {/* ---------- HEADER + BUTTON ---------- */}
      <div className="shadow p-4 rounded mb-4">
        <div className="d-flex justify-content-between">
          <h3>Expense Overview</h3>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            + Add Expense
          </button>
        </div>

        <p>Track your spending over time</p>

        {/* ---------- GRAPH ---------- */}
        <div style={{ width: "100%", height: 400 }}>
          <ResponsiveContainer>
            <AreaChart data={graphData}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6a5cff" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#6a5cff" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="amount"
                stroke="#6a5cff"
                fill="url(#g1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ---------- EXPENSE LIST ---------- */}
      <div className="shadow p-4 rounded">
          <div className="d-flex justify-content-between">
          <h2>All Expenses</h2>
        </div>

        <div className="income-list mt-4">
        {expenseList.length === 0 && <p>No expense added yet</p>}

      

          {expenseList.map((exp, i) => (
            <div className="income-item" key={i}>
              <div>
                <h4 className=" text-black">{exp.category}</h4>
                <p className=" text-secondary  "> {exp.date}</p>
              </div>
              <div className="amount"> + Rs {exp.amount}</div>
            </div>
          ))}
          </div>
      </div>

      {/* ---------- POPUP FORM ---------- */}
      {showForm && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
             style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white p-4 rounded shadow" style={{ width: "400px" }}>
            <h5>Add Expense</h5>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit}>
              <input
                name="category"
                className="form-control mb-2"
                placeholder="Category"
                onChange={handleChange}
              />

              <input
                name="amount"
                type="number"
                className="form-control mb-2"
                placeholder="Amount"
                onChange={handleChange}
              />

              <input
                name="date"
                type="date"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100" type="submit">
                Save
              </button>

              <button
                className="btn btn-light w-100 mt-2"
                type="button"
                onClick={() => setShowForm(false)}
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

export default Expense;
