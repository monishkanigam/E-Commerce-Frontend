import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

const LoginPage = () => {
  // initial usestate
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  //form ki input fileds
  const handleInput = (e) => {
    const name = e.target.name;
    console.log("name:", name);
    const value = e.target.value;
    console.log("value:", value);

    setLogin({
      ...login,
      [name]: value,
    });
  };
  // form submit hone ke baad
  const handlesubmit = async (e) => {
    e.preventDefault();
    console.log("email:", login.email);
    console.log("password:", login.password);

    setLogin({
      email: "",
      password: "",
    });
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(login),
      });
      if (response.ok) {
        toast.success("login successfully!Welcome to home page❤️");
        const data = await response.json();
        console.log("data:", data);
        localStorage.setItem("token", data.token);
        
        navigate("/home");
      }else{
          toast.error(data.error||"something went wrong! plz try again")
        }
    } catch (error) {
      console.log("login:", error);
       toast.error("invalid email or password");
    }
  };
  return (
    <div className="flex justify-center items-center h-145 bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-96">
        <h1 className="text-2xl font-bold">Login Form</h1>

        <form onSubmit={handlesubmit} className="mt-6 space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={login.email}
              onChange={handleInput}
              placeholder="Enter email"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={login.password}
              onChange={handleInput}
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* login Button */}
          <button className="w-full bg-gray-700 text-white py-2 rounded-lg shadow-md hover:bg-gray-800">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
