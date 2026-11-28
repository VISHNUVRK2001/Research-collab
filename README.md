# 🎓 ResearchCollab - Research Proposal & Collaboration Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge&logo=vercel)]([https://www.vishnurk.online/#work](https://reactapp-chi-pink.vercel.app/login)
[![Portfolio](https://img.shields.io/badge/Portfolio-vishnurk.online-purple?style=for-the-badge)](https://www.vishnurk.online/#work)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)

A fullstack collaborative research management system bridging the gap between academic **Mentors** (faculty/professors) and **Researchers** (students/fellows). The platform enables mentors to publish research areas and evaluate submissions, while researchers explore topics, submit proposals with document attachments, and track review feedback in real-time.

---

## 🚀 Live Demo & Portfolio

- **Portfolio**: [vishnurk.online/#work](https://www.vishnurk.online/#work)
- **Live Demo**: *(https://reactapp-chi-pink.vercel.app/login)*

---

## 🔑 Guest Demo Credentials

The login page features a built-in **Guest Demo Logins** card with one-click credential auto-fill:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Researcher** | `researcher1234@gmail.com` | `respasss@123` | Browse topics, submit proposals (PDF/DOC), track review status |
| **Mentor** | `mentor1234@gmail.com` | `menpasss@123` | Create research profiles, review proposals, approve/reject with feedback |

---

## ✨ Key Features

- **Role-Based Access Control (RBAC)**: Distinct permissions and personalized dashboards for Mentors and Researchers with secure JWT authentication.
- **Research Area Publishing**: Mentors can post research domains, topics, descriptions, and eligibility criteria.
- **Proposal Submission & Management**: Researchers upload proposals (PDF/DOC documents up to 5 MB) linked to specific mentor research profiles.
- **In-App Document Preview**: Built-in modal viewer allows mentors to inspect submitted proposal files without leaving the platform.
- **Status Tracking & Feedback**: Real-time review lifecycle (`Pending`, `Accepted`, `Rejected`) with mentor review comments.
- **Responsive Modern UI**: Built with React 18, Tailwind CSS, and interactive modal dialogs.
- **Interactive API Documentation**: OpenAPI 3.0 / Swagger UI documentation available at `/api-docs`.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit & React Hooks
- **Form Handling**: React Hook Form

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB & Mongoose
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs
- **File Uploads**: Multer & AWS S3 (`@aws-sdk/client-s3`, `multer-s3`)
- **API Documentation**: Swagger UI (`swagger-ui-express`, `yamljs`)
- **Notifications**: Nodemailer

---

## 💻 Local Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas connection string)

### 1. Clone the Repository
```bash
git clone https://github.com/VISHNUVRK2001/Research-collab.git
cd Research-collab
```

### 2. Configure Backend (`nodeapp`)
```bash
cd nodeapp
npm install
```
Create a `.env` file in `nodeapp/`:
```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=24h
JWT_OTP_EXPIRE=10m
```
Seed demo users:
```bash
npm run seed
```
Start the backend server:
```bash
npm start
```

### 3. Configure Frontend (`reactapp`)
In a new terminal:
```bash
cd reactapp
npm install --legacy-peer-deps
```
Create a `.env` file in `reactapp/`:
```env
REACT_APP_API_BASE_URL=http://localhost:8080
PORT=8081
```
Start the frontend development server:
```bash
npm start
```

Open [http://localhost:8081](http://localhost:8081) in your browser.

---

## 👤 Author

**Vishnu RK**
- Portfolio: [vishnurk.online](https://www.vishnurk.online/)
- GitHub: [@VISHNUVRK2001](https://github.com/VISHNUVRK2001)
