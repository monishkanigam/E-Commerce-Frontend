import React from "react";
import { Link } from "react-router-dom";
import {FiLogOut} from 'react-icons/fi';
const Navbar = () => {
  return (
    <>
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-700">MyApp</h1>
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-gray-600 hover:text-gray-900 ">
            Home
          </Link>
          <Link to="/register" className="text-gray-600 hover:text-gray-900 ">
            Register
          </Link>
          <Link to="/login" className="text-gray-600 hover:text-gray-900 ">
            Login
          </Link>
          {/* icon button */}
          <button className=" text-gray-600 hover:text-red-500">
           <FiLogOut size={26} className="cursor-pointer"/>
          </button>
          
        </div>
      </nav>
    </>
  );
};

export default Navbar;
