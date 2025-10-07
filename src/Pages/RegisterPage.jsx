import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const RegisterPage = () => {
  const [user, setUser] = useState({
    // initial usestate
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const navigate=useNavigate();

//   input field change pr
  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

//   form submit hone ke baad
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("firstname:", user.firstName);
    console.log("lastname:", user.lastName);
    console.log("email:", user.email);
    console.log("password:", user.password);

    setUser({
        firstName:"",
        lastName:"",
        email:"",
        password:""
    });

    try {
        const response=await fetch("http://localhost:8080/api/auth/register",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(user)
        });
        if(response.ok){
            const res_Data=await response.json();
           console.log("res_data:",res_Data);
            navigate("/login");
        }
    } catch (error) {
        console.log("register:",error);
    }
  };

  return (
    <div className="flex justify-center items-center h-145 bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-96">
        <h1 className="text-2xl font-bold">Create Account</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* firstname */}
          <div>
            <label className="block text-gray-600 mb-1">First Name</label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              value={user.firstName}
              onChange={handleInput}
              placeholder="enter first name"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-gray-600 mb-1">Last Name</label>
            <input
              type="text"
              placeholder="Enter last name"
              id="lastName"
              name="lastName"
              onChange={handleInput}
              value={user.lastName}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={user.email}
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
              value={user.password}
              onChange={handleInput}
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>

          {/* Register Button */}
          <button className="w-full bg-gray-700 text-white py-2 rounded-lg shadow-md hover:bg-gray-800">
            Register
          </button>

          {/* Already have account */}
          <p className="text-center text-sm text-gray-500 mt-3">
            Already have an account?
            <a
              href="/login"
              className="text-gray-700 font-semibold hover:underline ml-1"
            >
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
