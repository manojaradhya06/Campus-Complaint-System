Campus Complaint System

This project is a simple web application built to help students report and track issues on campus. Instead of complaints getting ignored, this system allows users to submit problems and also support (upvote) existing ones so that important issues get more attention.

Features

* User registration and login
* Submit complaints with details like category and description
* Option to post complaints anonymously
* View all complaints in a dashboard
* Support (upvote) complaints
* Complaints are sorted based on number of supports
* Mark complaints as resolved
* Basic responsive design for different screen sizes

Tech Stack

* Frontend: React (Vite), CSS
* Backend: Node.js, Express
* Database: MongoDB
* Authentication: JWT, bcrypt

How it works

After logging in, a user can submit a complaint. All complaints are displayed on the dashboard where other users can support them. Complaints with more support appear at the top. Once an issue is solved, it can be marked as resolved and removed from the active list.

Setup

Clone the repository:

```id="1t1x8w"
git clone https://github.com/manojaradhya06/Campus-Complaint-System.git
```

### Backend

```id="td7g6c"
cd backend
npm install
npm start
```

Create a `.env` file in the backend folder:

```id="k4y3a7"
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Frontend

```id="4g0t9h"
npm install
npm run dev
```

Create a `.env` file in the root folder:

```id="z2g4sx"
VITE_API_URL=http://localhost:5000
```



