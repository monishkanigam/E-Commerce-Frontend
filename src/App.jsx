import {Routes, Route, Navigate } from "react-router-dom";
import './App.css'
import Navbar from './Components/Navbar'
import HomePage from './Pages/HomePage'
import RegisterPage from './Pages/RegisterPage'
import LoginPage from './Pages/LoginPage'
import Footer from './Components/Footer'
import ProductPage from "./Pages/ProductPage";
function App() {
  

  return (
   <div className="flex flex-col">
      {/* Fixed Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className="flex-1">
        <Routes>
          {/* Default route → Register */}
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<HomePage />} />
        </Routes>
      </div>

      {/* Fixed Footer */}
      <Footer />
    </div>
  )
}

export default App
