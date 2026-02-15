🚀 Collaborative Research Hub

Collaborative Research Hub is a full-stack MERN application designed to streamline academic collaboration between students and professors within an institution. The platform enables structured research matching, collaboration management, institutional research highlights, and community discussions through a secure, role-based system.

🛠 Tech Stack

MongoDB – NoSQL database (MongoDB Atlas)

Express.js – Backend REST API

React.js – Frontend UI (with Tailwind CSS)

Node.js – Server runtime

JWT – Authentication & role-based authorization

✨ Core Features
🔐 Authentication & Roles

Secure JWT-based authentication

Role-based access control:

Student

Professor

Admin

🎓 Student Dashboard

Complete research profile (department, interests, experience)

Professor recommendations based on research interests

Find research partners

Send collaboration requests

Track active and pending collaborations

👨‍🏫 Professor Dashboard

View and manage collaboration requests

Accept or reject student requests

Manage active collaborations

Update research profile

🛠 Admin Dashboard

Post and manage institutional research highlights

Showcase academic achievements

💬 Community Forum

Post and browse discussions

Categorized academic conversations

Collaborative knowledge sharing

⚙️ Project Structure
Collaborative-Research-Hub/
│
├── backend/      # Express server & APIs
├── frontend/     # React application
├── README.md
└── .gitignore

🔧 Local Setup
1️⃣ Backend Setup

Create an environment file:

backend/.env


Example:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000


Then run:

cd backend
npm install
npm start

2️⃣ Frontend Setup

Create:

frontend/.env


Add:

REACT_APP_API_URL=http://localhost:5000/api


Then run:

cd frontend
npm install
npm start

🌐 Deployment

Frontend: Vercel

Backend: Render

Database: MongoDB Atlas

Environment variables must be configured on hosting platforms.

🔒 Security Features

JWT-based authentication

Password hashing

Protected API routes

Role-based access enforcement

Environment-based configuration

📌 Future Enhancements

Real-time messaging between collaborators

Research document uploads

Email notifications

Admin analytics dashboard

Pagination & advanced search filters

📖 Architecture Overview

Frontend communicates with backend via RESTful APIs.
Backend connects securely to MongoDB Atlas and manages authentication, authorization, and business logic.
The application follows modular architecture for scalability and maintainability.

👨‍💻 Author

Ayush Surana
GitHub: https://github.com/ayushsurana2004