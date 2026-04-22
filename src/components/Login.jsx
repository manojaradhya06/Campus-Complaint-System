import React, { useState } from "react";
import { API_URL } from "../config";

import "./Login.css";
import amcLogo from "../assets/image.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (data.success) {
                localStorage.setItem("token", data.token);
                alert("Login successful!");
                navigate("/complaint");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-header">
                    <img src={amcLogo} alt="AMC Logo" className="login-logo" />
                    <h2>Campus Complaint System</h2>
                    <p>Login to continue</p>
                </div>

                <div className="login-form">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="login-btn" onClick={handleLogin}>
                        Login
                    </button>

                    <p className="signup-text">
                        Don’t have an account?{" "}
                        <span onClick={() => navigate("/register")}>Register</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;