import React, { useState } from "react";
import "./css/Register.css";
import { Link, useNavigate } from "react-router-dom";
import superbaseclient from "../helper/SuperbaseC.jsx";

const Register = () => {


    const [Error, setError] = useState("");

    const [Value, setValue] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [color, setColor] = useState("");



    const navigate = useNavigate();


    const HandleSubmit = async (e) => {
        e.preventDefault();

        setColor("red");


        if (Value.username === "" || Value.email === "" || Value.password === "") {
            setError("Please fill in all fields");
            return;
        }

        setError("");
        console.log("Registering");

        const { data, error } = await superbaseclient.auth.signUp({
            username: Value.username,
            email: Value.email,
            password: Value.password,
        });

        if (error) {
            setError(error.message);
            return;
        }

        if (data) {
            console.log("Registration successful", data);
            setColor("green");
            setError("Registration successful..");
            setTimeout(() => {
                navigate("/");
            }, 2000);
        }
    }

  return (
    <div id="register-container">

      <h1>CREATE ACCOUNT</h1>

      {Error && <p style={{ color: color }}>{Error}</p>}
      <input onChange={(e) => setValue({...Value, username: e.target.value})} id="username" type="text" placeholder="Username" />

      <br />

      <input onChange={(e) => setValue({...Value, email: e.target.value})} id="email" type="email" placeholder="Email" />
      <br />

      <input onChange={(e) => setValue({...Value, password: e.target.value})} id="password" type="password" placeholder="Password" />

      <br />

      <button onClick={HandleSubmit} id="register-button">
        Register
      </button>
      <p>
        Already have an account? <Link to="/">Login here</Link>
      </p>
    </div>
  );

};

export default Register;
