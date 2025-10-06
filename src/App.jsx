import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HomePage from "./pages/HomePage";
import PageNotFound from "./pages/PageNotFound";
import Navbar from "./components/Navbar";
import DashBoardLayout from "./pages/DashBoardLayout";

const App = () => {
  return (
    <div className="">
      
      <Router>
        <Navbar/>
        <Routes>
          <Route index path="/" element={<HomePage/>}/>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register/>} />
          <Route path="*" element={<PageNotFound/>}/>
          <Route  path='/dashboard' element={<DashBoardLayout/>}> 
            <Route path="profile" element={<p>my Profile</p>}/>
            <Route path="setting" element={<p>my Setting</p>}/>

          </Route>
        </Routes>
      </Router>
     
    </div>
  );
};

export default App;

const Layout = () => {


 return (
    <>
      
    </>
  );
};
