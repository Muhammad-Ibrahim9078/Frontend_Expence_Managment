import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineArrowDown } from "react-icons/ai";
import Swal from "sweetalert2";

const LogoutBtn = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444", // red
      cancelButtonColor: "#6b7280", // gray
      confirmButtonText: "Yes, Logout!",
      cancelButtonText: "No, Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        // Clear local storage or token
        localStorage.removeItem("token"); 
        // Redirect to login page
        navigate("/login");

        Swal.fire({
          icon: "success",
          title: "Logged out!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full flex justify-center">
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-md transition"
      >
        <AiOutlineArrowDown size={20} /> Logout
      </button>
    </div>
  );
};

export default LogoutBtn;