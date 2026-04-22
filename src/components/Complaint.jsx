import React, { useState, useEffect } from 'react';
import { API_URL } from "../config";

import './Complaint.css';
import amcImage from '../assets/amc.jpg';
import amcLogo from '../assets/image.png';
import { useNavigate } from "react-router-dom";


const Complaint = () => {

    const navigate = useNavigate();

    // Form States
    const [name, setName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [email, setEmail] = useState("");
    const [category, setCategory] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [anonymous, setAnonymous] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
        }
    }, []);

    // Submit Handler
    const handleSubmit = async () => {
        if (!name || !studentId || !email || !category || !title || !description) {
            alert("Please fill all required fields!");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/complaints`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: localStorage.getItem("token")
                },
                body: JSON.stringify({
                    name,
                    studentId,
                    email,
                    category,
                    title,
                    description,
                    anonymous
                })
            });

            const result = await response.json();

            if (result.success) {
                alert("Complaint Submitted!");
                navigate("/dashboard");  // 👈 automatically go to dashboard
            } else {
                alert("Submission failed!");
            }
        } catch (error) {
            console.log(error);
            alert("Server error!");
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
                    <div className='dashboard-1'>
                        <button className="active">
                            Submit Complaint
                        </button>
                    </div>

                    <div className='dashboard-2'>
                        <button onClick={() => navigate("/dashboard")}>
                            View Complaints
                        </button>
                    </div>
                </div>
            </div>

            {/* MAIN UI */}
            <div className='details'>
                <div className='info'>
                    <div className='info-heading'>
                        <div className='info-title'>
                            <span>Make Your Voice Heard</span>
                        </div>
                        <div className='info-p'>
                            <p>Report issues and help us create a better learning environment.</p>
                        </div>
                    </div>

                    <div className='card-contains'>
                        <div className='card'>
                            <span className="material-symbols-outlined">chat_bubble</span>
                            <h4>Easy Reporting</h4>
                            <p>Submit complaints easily with our form</p>
                        </div>
                        <div className='card'>
                            <span className="material-symbols-outlined">domino_mask</span>
                            <h4>Anonymous Option</h4>
                            <p>Report issues confidentially</p>
                        </div>
                        <div className='card'>
                            <span className="material-symbols-outlined">recommend</span>
                            <h4>Community Support</h4>
                            <p>Upvote similar complaints</p>
                        </div>
                        <div className='card'>
                            <span className="material-symbols-outlined">trending_up</span>
                            <h4>Track Progress</h4>
                            <p>Monitor status in real-time</p>
                        </div>
                    </div>

                    <div className='info-foot'>
                        <p><span>Community Driven:</span> Submit and support complaints anonymously.</p>
                    </div>
                </div>

                <div className='image'>
                    <img src={amcImage} alt="AMC College" />
                </div>
            </div>

            {/* COMPLAINT FORM */}
            <div className='complaint-card'>
                <div className='complaint-head'>
                    <div className='complaint-h4'>Submit a Complaint</div>
                    <div className='complaint-p'>
                        <p>Help us improve campus life by reporting issues</p>
                    </div>
                </div>

                <div className='student-info'>
                    <h4>Student Information</h4>
                    <div className='form-row'>
                        <div>
                            <label>Full Name *</label>
                            <input
                                type="text"
                                placeholder='Enter your full name'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label>Student ID *</label>
                            <input
                                type="text"
                                placeholder='Enter your student ID'
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className='form-row-full'>
                    <label>Email Address *</label>
                    <input
                        type="email"
                        placeholder='Enter your email address'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className='complaint-details'>
                    <h4>Complaint Details</h4>

                    <div className='form-row-full'>
                        <label>Category *</label>
                        <select
                            className='category'
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">Select complaint category</option>
                            <option value="Staff">Staff</option>
                            <option value="Teaching">Teaching</option>
                            <option value="Food">Canteen</option>
                            <option value="Maintenance">Maintenance</option>
                        </select>
                    </div>

                    <div className='form-row-full'>
                        <label>Complaint Title *</label>
                        <input
                            type="text"
                            placeholder='Brief summary of the issue'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className='form-row-full'>
                        <label>Detailed Description *</label>
                        <textarea
                            rows={4}
                            placeholder='Provide detailed information'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                    </div>

                    {/* Anonymous Option */}
                    <div style={{ marginTop: "10px" }}>
                        <input
                            type="checkbox"
                            checked={anonymous}
                            onChange={() => setAnonymous(!anonymous)}
                        /> Submit Anonymously
                    </div>
                </div>

                <div className='submit'>
                    <button className='btn' onClick={handleSubmit}>Submit Complaint</button>
                </div>
            </div>
        </>
    );
};

export default Complaint;
