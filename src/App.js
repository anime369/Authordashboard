import React from "react";
import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import Articles from "./components/Articles";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        <Sidebar />   {/* Sidebar now has links */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/authordashboard/profile" element={<Profile />} />
            <Route path="/authordashboard/articles" element={<Articles />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

