import React from "react";
import Sidebar from "../components/Sidebar";
import StatsCards from "./StatsCards";
import RecentTransaction from "./RecentTransaction";
import RecentIncome from "./RecentIncome";
import RecentExpense from "./RecentExpense";
import ChartSection from "./ChartSection";
import "./DashboardStyle.css"

const Dashboard = () => {
  return (
    <>
      <Sidebar />

     <div className="container-fluid mt-5  bg-light">
       <div className="main-content">

        <StatsCards />
        <ChartSection />

        <div className="bottom-section">
          <RecentTransaction />
          <RecentIncome />
          <RecentExpense />
        </div>

      </div>
     </div>
    </>
  );
};

export default Dashboard;
