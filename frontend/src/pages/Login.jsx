import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        formData,
        {withCredentials:true}
      );

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/movies");
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div
      className="min-h-screen relative flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/9c3fae3b-b1dc-4a4d-8c5a-3e3aa8b0ca98/9b7d6b8a-69fa-4f2b-bf8e-b1f1d9c5e8c7/IN-en-20230828-popsignuptwoweeks-perspective_alpha_website_medium.jpg')"
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Netflix Logo */}
      <h1 className="absolute top-6 left-10 text-red-600 text-4xl font-bold z-10">
        NETFLIX
      </h1>

      {/* Login Card */}
      <div className="relative z-10 bg-black/80 p-12 rounded-md w-full max-w-md text-white shadow-2xl">

        <h2 className="text-3xl font-bold mb-8">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email or phone number"
            className="w-full p-3 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded font-semibold transition"
          >
            Sign In
          </button>

        </form>

        <div className="flex justify-between text-sm text-gray-400 mt-4">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>

          <span className="cursor-pointer hover:underline">
            Need help?
          </span>
        </div>

        <p className="text-gray-400 mt-8 text-sm">
          New to Netflix?{" "}
          <span
            className="text-white cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Sign up now
          </span>
        </p>

        <p className="text-gray-500 text-xs mt-4">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>

      </div>

    </div>
  );
};

export default Login;