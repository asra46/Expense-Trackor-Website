import React from "react";
import "./DashboardStyle.css"



const StatsCards = () => {
  return (
    <div className="stats">
      
      {/* Total Balance */}
      <div className="stat-card stat-balance  shadow">
        <div className="stat-header">
          <p className="stat-title">Total Balance 💰</p>
        </div>

        <h2 className="stat-amount">$79,100</h2>

        <p className="stat-info">Updated today</p>
      </div>

      {/* Total Income */}
      <div className="stat-card stat-income  shadow">
        <div className="stat-header">
          <p className="stat-title">Total Income 📈</p>
        </div>

        <h2 className="stat-amount">$86,200</h2>

        <p className="stat-info">This month</p>
      </div>

      {/* Total Expense */}
      <div className="stat-card  stat-expense  shadow  ">
        <div className="stat-header">
          <p className="stat-title">Total Expenses 📉</p>
        </div>

        <h2 className="stat-amount">$7,100</h2>

        <p className="stat-info ">This month</p>
      </div>

    </div>
  );
};

export default StatsCards;
