import { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { AiOutlineDashboard, AiOutlineArrowUp, AiOutlineArrowDown } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import LogoutBtn from "./LogoutBtn";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  function showSideBar() {
    setIsOpen(prev => !prev);
  }

  let navigate = useNavigate();
  const linkStyle = (path) =>
    `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200 
     ${location.pathname === path
      ? "bg-white text-blue-600 font-semibold shadow-md"
      : "hover:bg-white/20 hover:translate-x-1"}`;

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={showSideBar}
        className="absolute top-4 left-4 bg-blue-600 hover:bg-blue-700 p-2 rounded-xl text-white shadow-md transition z-50"
      >
        ☰ Menu
      </button>

      {/* Sidebar */}
      <div
        className={`p-3 w-64 h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white  fixed top-0 left-0
        transform transition-transform duration-300 ease-in-out z-50 shadow-2xl
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-end mb-4">
          <button onClick={showSideBar} className="mt-5 pr-2 hover:scale-110 transition">
            <IoIosCloseCircleOutline size={28} />
          </button>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-8 tracking-wide">
          Expense Tracker
        </h1>

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="bg-white/20 p-3 rounded-full mb-3 backdrop-blur-md">
            <CgProfile size={60} />
          </div>
          <p className="text-sm opacity-80">Welcome Back 👋</p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-4 text-lg">
          <Link to="/dashboard" className={linkStyle("/dashboard")}>
            <AiOutlineDashboard size={20} /> Dashboard
          </Link>

          <Link to="/income" className={linkStyle("/income")}>
            <AiOutlineArrowUp size={20} /> Income
          </Link>

          <Link to="/expence" className={linkStyle("/expence")}>
            <AiOutlineArrowDown size={20} /> Expense
          </Link>
        </div>

          <div>
            <LogoutBtn />
          </div>
      </div>

      {/* Page Content */}
      <div
        className={`min-h-screen bg-gray-100 p-6 transition-all duration-300
        ${isOpen ? "ml-64" : "ml-0"}`}
      >
        <Outlet />
      </div>
    </>
  );
}

export default Sidebar;