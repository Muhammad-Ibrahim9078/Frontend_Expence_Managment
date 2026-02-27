import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdAccountBalanceWallet } from "react-icons/md";
import { FaMoneyBillWave } from "react-icons/fa";
import { FaHandHoldingDollar } from "react-icons/fa6";

function TopCard() {
  const [summary, setSummary] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
  });

  useEffect(() => {
    axios
      .get("https://backend-practice-orvh.onrender.com/data/all")
      .then((res) => {
        if (res.data.status) {
          const { balance, totalIncome, totalExpense } = res.data.summary;
          setSummary({ balance, totalIncome, totalExpense });
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const cards = [
    {
      title: "Total Balance",
      value: summary.balance,
      icon: <MdAccountBalanceWallet size={24} />,
      bg: "bg-purple-500",
    },
    {
      title: "Total Income",
      value: summary.totalIncome,
      icon: <FaMoneyBillWave size={22} />,
      bg: "bg-green-500",
    },
    {
      title: "Total Expenses",
      value: summary.totalExpense,
      icon: <FaHandHoldingDollar size={22} />,
      bg: "bg-red-500",
    },
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center md:justify-start p-4">
      {cards.map((card, i) => (
        <div
          key={i}
          className="flex items-center gap-4 bg-white shadow-lg rounded-2xl p-5 w-[280px] hover:scale-105 transition-transform duration-300 cursor-pointer border-l-4"
          style={{ borderLeftColor: card.bg.includes("purple") ? "#8b5cf6" : card.bg.includes("green") ? "#22c55e" : "#ef4444" }}
        >
          <div className={`${card.bg} w-12 h-12 flex items-center justify-center rounded-full text-white shadow-md`}>
            {card.icon}
          </div>
          <div>
            <p className="text-gray-500 text-sm">{card.title}</p>
            <h2 className="text-xl font-bold">${card.value.toLocaleString()}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TopCard;