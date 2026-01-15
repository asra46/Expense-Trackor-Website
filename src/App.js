import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import SignUp from "./auth/SignUp";
import Login from "./auth/Login";

import Dashboard from "./dashboard/Dashboard";
import Expense from "./dashboard/Expense";
import Income from "./dashboard/Income";

import Layout from "./components/Layout";

const App = () => {
  return (
    <>
      {/* Public pages navbar only */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/signup"
          element={
            <>
              <Navbar />
              <SignUp />
            </>
          }
        />

        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
            </>
          }
        />

        {/* PAGES WITH SIDEBAR + NAVBAR */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/income"
          element={
            <Layout>
              <Income />
            </Layout>
          }
        />

        <Route
          path="/expense"
          element={
            <Layout>
              <Expense />
            </Layout>
          }
        />
      </Routes>
    </>
  );
};

export default App;
