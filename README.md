# 🌤️ Full-Stack Weather Dashboard

A beautiful, functional full-stack Weather Dashboard application built with the **MERN** stack (MongoDB, Express, React, Node.js). It fetches and displays real-time weather data leveraging the OpenWeather API, and incorporates user authentication to store search history and individual user preferences.

## ✨ Features

- **Real-Time Weather Data:** Integrated with the OpenWeather API to provide up-to-date current weather conditions and forecasts.
- **User Authentication:** Secure login and registration flows built with JWT (JSON Web Tokens) and bcrypt for password hashing.
- **Search History & Preferences:** Save personalized location preferences and view past search history (stored persistently in a secure MongoDB database).
- **Interactive Visualizations:** Sleek and dynamic weather data graphs built via Recharts.
- **Modern & Responsive UI:** Fully responsive frontend designed with React, styled smoothly using Tailwind CSS, and iconized with Lucide React.
- **MVC Architecture:** Clean separation of concerns in the backend implementation following the Model-View-Controller pattern.

---

## 🛠️ Technology Stack

**Frontend:**
- [React.js](https://reactjs.org/) (bootstrapped with [Vite](https://vitejs.dev/))
- [Tailwind CSS](https://tailwindcss.com/) for modern, utility-first styling
- [React Router](https://reactrouter.com/) for declarative routing
- [Recharts](https://recharts.org/) for rendering immersive data charts
- [Axios](https://axios-http.com/) for handling HTTP requests

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) for data modeling and persistent storage
- [JSON Web Tokens (JWT)](https://jwt.io/) for API route security and protecting user endpoints
- [Bcrypt](https://www.npmjs.com/package/bcrypt) for secure password encryption

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Ensure you have the following installed on your local development environment:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- An active API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd FWD-Project
   ```

2. **Setup the Backend (Server):**
   ```bash
   cd server
   # Install backend dependencies
   npm install
   ```
   - Create a `.env` file in the `server` directory and configure the following environment variables:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret_key
     OPENWEATHER_API_KEY=your_openweathermap_api_key
     ```
   - Start the backend server:
     ```bash
     node server.js
     ```

3. **Setup the Frontend (Client):**
   ```bash
   cd ../client
   # Install frontend dependencies
   npm install
   ```
   - Start the Vite development frontend server:
     ```bash
     npm run dev
     ```

4. You can now access the application frontend at `http://localhost:5173` (or the port specified by Vite)!

---

## 📂 Project Structure

```
FWD-Project/
├── client/                 # React Frontend (Vite)
│   ├── src/                
│   │   ├── assets/         # Static assets (images, icons)
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context API files for global state management
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Application views/pages
│   │   ├── services/       # API call modules (Axios instances)
│   │   ├── App.jsx         # Root frontend component
│   │   └── main.jsx        # React DOM entry point
│   └── package.json    
├── server/                 # Express/Node Backend
│   ├── config/             # Database and environment configurations
│   ├── controllers/        # Application logic & request handling
│   ├── middleware/         # Custom Express middlewares (e.g., authorization headers)
│   ├── models/             # Mongoose database schemas (e.g., User, SearchHistory)
│   ├── routes/             # API endpoint definitions
│   ├── server.js           # Backend Server entry point
│   └── package.json    
└── README.md               # Project documentation
```

---
*Developed as part of a comprehensive Full-Stack Web Development endeavor to build a responsive, data-driven application with practical user interaction and modern UI/UX design.*
