import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Income from "./pages/Income.jsx";
import Expense from "./pages/Expense.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

//  Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children ? children : <Outlet />;
};

//  Public Route Component (Login / Signup)
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }
  return children ? children : <Outlet />;
};

const router = createBrowserRouter([
  // Protected Routes (Require token)
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Sidebar />, // Layout with Sidebar
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/income", element: <Income /> },
          { path: "/expence", element: <Expense /> },
          { path: "/", element: <Navigate to="/dashboard" /> }, // default redirect
        ],
      },
    ],
  },

  // Public Routes (Login / Signup)
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/app", element: <App /> }, // agar app koi public page hai
    ],
  },

  // Catch all → redirect based on token
  {
    path: "*",
    element: localStorage.getItem("token") ? <Navigate to="/dashboard" /> : <Navigate to="/login" />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);