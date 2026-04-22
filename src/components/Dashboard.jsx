import React, { useEffect, useState } from "react";
import { API_URL } from "../config";

import "./Dashboard.css";
import amcLogo from "../assets/image.png";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);

    // Fetch complaints from backend
    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        fetch(`${API_URL}/api/complaints`, {
            headers: {
                Authorization: localStorage.getItem("token")
            }
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setComplaints(data.complaints);
                }
            })
            .catch((err) => console.log(err));
    }, []);

    const supportComplaint = async (id) => {
        // Get supported complaints from localStorage
        const supportedComplaints = JSON.parse(localStorage.getItem("supportedComplaints")) || [];

        // Check if already supported
        if (supportedComplaints.includes(id)) {
            alert("You already supported this complaint!");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/api/complaints/${id}/support`, {
                method: "PUT",
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            const data = await res.json();

            if (data.success) {
                // Update UI using backend response
                setComplaints((prev) =>
                    prev.map((c) =>
                        c._id === id ? data.complaint : c
                    )
                );

                // Save supported complaint ID in localStorage
                localStorage.setItem(
                    "supportedComplaints",
                    JSON.stringify([...supportedComplaints, id])
                );
            }

        } catch (error) {
            console.log(error);
        }
    };

    const resolveComplaint = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to mark this complaint as resolved?"
        );

        if (!confirmDelete) return;

        try {
            const res = await fetch(`${API_URL}/api/complaints/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: localStorage.getItem("token")
                }
            });

            const data = await res.json();

            if (data.success) {
                setComplaints((prev) => prev.filter((c) => c._id !== id));
                alert("Complaint marked as resolved and removed.");
            } else {
                alert("Failed to resolve complaint.");
            }
        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    };

    return (
        <>
            {/* HEADER */}
            <div className='header'>
                <div className='topic'>
                    <div className='amc-logo'>
                        <img src={amcLogo} alt="AMC Logo" />
                    </div>

                    <div>
                        <div className='ccs'>
                            <h2>Campus Complaint System</h2>
                        </div>
                        <div className='extra'>
                            <p>Report & Track Issues</p>
                        </div>
                    </div>
                </div>

                {/* TABS */}
                <div className='dashboards'>
                    <button onClick={() => navigate("/complaint")}>
                        Submit Complaint
                    </button>
                    <button className="active">
                        View Complaints
                    </button>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="view-container">

                {/* If no complaints in DB */}
                {complaints.length === 0 && (
                    <p style={{ textAlign: "center", marginTop: "30px", color: "#777", fontSize: "18px" }}>
                        No complaints submitted yet.
                    </p>
                )}

                {/* MAP COMPLAINTS */}
                {complaints.map((c) => (
                    <div className="view-card" key={c._id}>

                        {/* Header row */}
                        <div className="view-header">
                            <h3>{c.title}</h3>

                            <div className="tag-row">
                                <span className="tag orange">{c.status}</span>
                                <span className="tag yellow">{c.priority}</span>
                            </div>
                        </div>

                        {/* Category, location, anonymity */}
                        <div className="meta">
                            <p><strong>Category:</strong> {c.category}</p>
                            <p><strong>Location:</strong> Campus Area</p>
                            <p>
                                <span className="anonymous">
                                    {c.anonymous ? "👤 Anonymous" : c.name}
                                </span>
                            </p>
                        </div>

                        {/* Description */}
                        <p className="desc">{c.description}</p>

                        {/* Bottom row */}
                        <div className="bottom-row">
                            <p className="submitted">
                                Submitted: {new Date(c.submittedAt).toLocaleDateString()}
                            </p>

                            <div className="action-buttons">
                                <button
                                    className="support-btn"
                                    onClick={() => supportComplaint(c._id)}
                                >
                                    👍 Support ({c.supports})
                                </button>

                                <button
                                    className="resolved-btn"
                                    onClick={() => resolveComplaint(c._id)}
                                >
                                    ✅ Resolved
                                </button>
                            </div>
                        </div>

                    </div>
                ))}

            </div>
        </>
    );
};

export default Dashboard;
