import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log(res.data);
      
      // ✅ 1. SAVE THE TOKEN!
      localStorage.setItem("token", res.data.token);
      
      // Save the user info
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      alert("Login Successful!");
      navigate("/admin/dashboard"); 
      
    } catch (err: any) {
      console.error(err);
      alert("Invalid Credentials or Server Error");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-md w-full max-w-sm">
        <h2 className="text-2xl mb-6 font-bold text-center">Admin Login</h2>
        <input
          className="block w-full p-2 mb-4 border rounded"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="block w-full p-2 mb-6 border rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;