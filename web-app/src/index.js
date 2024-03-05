import { React, StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage/LandingPage";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
   <StrictMode>
      <Router>
         <Routes>
            <Route path="/" element={<LandingPage />} />
         </Routes>
      </Router>
   </StrictMode>
);
