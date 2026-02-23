# 🌿 Digital Detox

A production-ready web application designed to help users reduce screen time, improve focus, and regain control over their digital lives.

## 🚀 Features

- **Authentication**: JWT-based login/register with protected routes.
- **Dashboard**: Real-time productivity metrics, streaks, and focus summaries.
- **Task Management**: Full CRUD with priorities, due dates, and "Important" tags.
- **Pomodoro Timer**: Customizable focus/break cycles with sound notifications.
- **Detox Mode**: A minimalistic, distraction-free UI to help you stay focused.
- **Analytics**: Weekly productivity charts (Focus time & Task completion).
- **Reminders**: Set browser notifications for your essential tasks.
- **Theme Support**: Adaptive Dark & Light mode.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Recharts.
- **Backend**: Node.js, Express, JWT, Bcrypt.
- **Database**: MongoDB (Mongoose).

## 🏃‍♂️ How to Run Locally

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally (default: `mongodb://localhost:27017/digital_detox`).

### 2. Setup Backend
```bash
cd backend
npm install
# Seed the database with demo data
npm run seed
# Start dev server
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

### 4. Demo Credentials
If you ran `npm run seed`, you can login with:
- **Email**: `demo@example.com`
- **Password**: `password123`

## 📂 Project Structure

- `/frontend`: React application.
- `/backend`: Node.js/Express API.
- `/backend/models`: MongoDB Schemas.
- `/backend/routes`: API Endpoints.
- `/frontend/src/context`: Auth & Theme management.
- `/frontend/src/pages`: Feature-specific views.

## 🔐 Environment Variables

### Backend (`/backend/.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital_detox
JWT_SECRET=your_super_secret_key
```

### Frontend (`/frontend/.env.local`)
```
VITE_API_URL=http://localhost:5000/api
```
