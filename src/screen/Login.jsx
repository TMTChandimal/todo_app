import React, { useState, useEffect } from "react";
import "./css/Login.css";
import { Link, useNavigate } from "react-router-dom";
import superbaseclient from "../helper/SuperbaseC.jsx";

const Login = () => {
  const [Value, setValue] = useState({
    email: "",
    password: "",
  });

  const [Error, setError] = useState("");
  const navigate = useNavigate();

  const [ color, setColor] = useState("");


  const HandleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    setColor("red");

    if (Value.email === "" || Value.password === "") {
      setError("Please fill in both email and password");
      return;
    }

    const { data, error } = await superbaseclient.auth.signInWithPassword({
      email: Value.email,
      password: Value.password,
    });

    if (error) {
      setError(error.message);
      return;
    }

    if (data) {
      console.log("Login successful", data);
      setColor("green");
      setError("Login successful..");
      setTimeout(() => {
        navigate("/dashboard");
      }, 300);
    }
  };

  return (
    <div id="login-container">
      <h2>LOGIN</h2>

      {Error && <p style={{ color: color }}>{Error}</p>}

      <input
        onChange={(e) => setValue({ ...Value, email: e.target.value })}
        id="Email"
        type="text"
        name="email"
        placeholder="Email"
        value={Value.email}
      />

      <br />

      <input
        onChange={(e) => setValue({ ...Value, password: e.target.value })}
        id="password"
        type="password"
        name="password"
        placeholder="Password"
        value={Value.password}
      />

      <br />

      <button onClick={HandleSubmit} id="login-button">
        Login
      </button>

      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
