import React, { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const RecentIncome = () => {

  const [recentIncome , setRecentIncome] = useState([]);

  useEffect(() => {
    const incomeList = JSON.parse(localStorage.getItem("incomeRecords")) || [];
    setRecentIncome(incomeList);
  }, []);

  // convert for graph
  const chartData = recentIncome.map(item => ({
    month: item.date,
    income: Number(item.amount),
  }));

  return (
    <>
    
    <div>


     <div className='recent-income-wrapper  mt-5'>
       {/* TABLE */}
      <div className="recent-income-section income-table  shadow bg-white p-4">
              <h3 className=' fw-bold'>Recent Income</h3>

    

        {recentIncome.length === 0 && (
          <p className="p-3">No income added yet...</p>
        )}

        {recentIncome.slice(0,5).map((item, index) => (
        <div className="income-item" key={index}>
              <div>
                <h4 className=" text-black">{item.title}</h4>
                <p className=" text-secondary  ">{item.date}</p>
              </div>
              <div className="amount">+ Rs {item.amount}</div>
            </div>
        ))}

      </div>

      {/* BAR CHART */}
      <div className="recent-income-charts chart-container bg-white shadow p-5 rounded-2">

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="income"  fill="#0d50ae"/>
          </BarChart>
        </ResponsiveContainer>

      </div>
     </div>

    </div>
    
    </>
  )
}

export default RecentIncome
