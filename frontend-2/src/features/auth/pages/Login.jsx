import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { SpinnerButton } from "@/components/ui/spinner";

const Login = () => {
  const { user, loading, handleLogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()

  const submitHandler = async (e) => {
    e.preventDefault();
    const res = await handleLogin(username, password);
    if(res?.success) {
        navigate("/")
    } else {
        alert(res?.error || "Login failed")
    }
  };

  if(loading){
    return(
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <SpinnerButton/>
       </div>
    )
  }
  return (
    <div className="w-full h-screen flex items-center justify-center bg-[#1F1F22] text-white">
      <div className="form-container w-90 lg:w-110">
        <h1 className="text-white/70 text-xl font-semibold tracking-wide mb-3">
          Login to Instagram
        </h1>
        <form onSubmit={submitHandler} className="flex flex-col gap-4 w-full">
          <input
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            className="px-3 py-3 rounded-2xl outline-0 outline-[#1A74E3] focus:outline-[1.5px] border-[1.5px] text-lg border-zinc-600"
            type="text"
            placeholder="Enter name"
            name="username"
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="px-3 py-3 rounded-2xl border-[1.5px] outline-0 outline-[#1A74E3] focus:outline-[1.5px] text-lg border-zinc-600"
            type="password"
            placeholder="Enter password"
            name="password"
          />
          <button className="px-3 py-2 rounded-full bg-[#1a74e387] font-semibold hover:bg-[#1A74E3] text-white/40 hover:text-white transition-all active:scale-[0.98] cursor-pointer text-lg border-zinc-600">
            Login
          </button>
        </form>
        <p className="mt-3">
          Don't have an account.{" "}
          <Link className="text-[#1A74E3] font-semibold" to="/register">
            Create one.
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
