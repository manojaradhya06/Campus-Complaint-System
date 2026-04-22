import React, { useState } from "react";
import "./Login.css"; // reuse same styling
import amcLogo from "../assets/image.png";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

const Register = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        if (!name || !email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();

            if (data.success) {
                alert("Registration successful! Please login.");
                navigate("/");
            } else {
                alert(data.message || "Registration failed");
            }
        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card register-card">

                <div className="login-header">
                    <img src={amcLogo} alt="AMC Logo" className="login-logo" />
                    <h2>Campus Complaint System</h2>
                    <p>Create your account</p>
                </div>

                <div className="login-form">
                    <label>Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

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
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="login-btn" onClick={handleRegister}>
                        Register
                    </button>

                    <p className="signup-text">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/login")}>Login</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;