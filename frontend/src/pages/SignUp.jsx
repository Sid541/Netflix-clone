import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        formData,
        {withCredentials:true}
      );

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/9d0dbfc7-8c16-4d5a-b0f1-94f572cca40a/3f8d4c2c-74bb-4f3c-bb18-bd6f66a701d5/IN-en-20240212-popsignuptwoweeks-perspective_alpha_website_large.jpg')",
      }}
    >
      <div className="bg-black bg-opacity-75 p-10 rounded-lg w-full max-w-md text-white shadow-xl">
        
        {/* Logo */}
        <h1 className="text-red-600 text-4xl font-bold mb-6 text-center">
          NETFLIX
        </h1>

        <h2 className="text-2xl font-semibold mb-6">Sign Up</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <input
            type="text"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-600"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-600"
            required
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-600"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-600"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded font-semibold transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <span
            className="text-white cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;