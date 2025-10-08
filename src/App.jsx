import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HomePage from "./pages/HomePage";
import PageNotFound from "./pages/PageNotFound";
import Navbar from "./components/Navbar";
import DashBoardLayout from "./pages/DashBoardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import DashBoardHome from "./pages/DashBoardHome";
import Profile from "./pages/Profile";
import ForgetPassword from "./pages/ForgetPassword";

const App = () => {
  return (
    <div className="">
      <Router>
        <Navbar />
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route index path="/" element={<HomePage />} />
            <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="*" element={<PageNotFound />} />


          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashBoardLayout />}>
              <Route index element={<DashBoardHome />} />
             

              <Route path="profile" element={<Profile/>} />
              <Route path="setting" element={<p>my Setting</p>} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

export default App;
