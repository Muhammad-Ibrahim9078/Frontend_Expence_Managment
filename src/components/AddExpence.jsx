import React, { useState } from 'react';
import { HiOutlineEmojiHappy } from 'react-icons/hi';
import { BsCoin, BsCalendarDate } from 'react-icons/bs';
import { MdAttachMoney } from 'react-icons/md';
import { FiBriefcase } from 'react-icons/fi';
import EmojiPicker from 'emoji-picker-react';
import axios from 'axios';

function AddExpense({ closeModal }) {

  const [selectedEmoji, setSelectedEmoji] = useState('💰');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');

  const onEmojiClick = (emojiData) => {
    setSelectedEmoji(emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleAddExpense = async () => {
    if (!title.trim() || !amount) {
      alert('Please fill all required fields');
      return;
    }

    const payload = {
      emoji: selectedEmoji || "💰",
      title: title.trim(),
      type: "expense",
      amount: Number(amount),
      date: date ? new Date(date).toISOString() : new Date().toISOString()
    };

    console.log("Sending Data:", payload);

    try {
      const res = await axios.post(
        "https://backend-practice-orvh.onrender.com/data/data",
        payload
      );

      console.log("Response:", res.data);
      closeModal();

      // Reset form
      setTitle('');
      setAmount('');
      setDate('');
      setSelectedEmoji('💰');

    } catch (error) {
      console.error("Error adding expense:", error.response?.data || error.message);
      alert("Something went wrong!");
    }
  };

  return (
    <div className='p-10 relative'>
      <button
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        onClick={closeModal}
      >
        ✕
      </button>

      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <BsCoin className="text-yellow-500" />
        Add Expense
      </h1>

      {/* Emoji Section */}
      <div className="flex flex-col items-center my-4 relative">
        <div className="relative">
          <div 
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-2xl cursor-pointer hover:scale-105 transition-transform shadow-lg"
          >
            {selectedEmoji}
          </div>

          <button 
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="absolute -bottom-1 -right-1 bg-white rounded-full p-1.5 shadow-md"
          >
            <HiOutlineEmojiHappy className="text-gray-600 text-sm" />
          </button>
        </div>

        {showEmojiPicker && (
          <div className="absolute mt-20 z-10">
            <EmojiPicker onEmojiClick={onEmojiClick} />
          </div>
        )}
      </div>

      {/* Form */}
      <div className="space-y-3">

        <div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <FiBriefcase />
            Expense Source
          </label>
          <input 
            type="text"
            placeholder="Freelance, Grocery, Rent..."
            className="w-full px-3 py-2 border rounded-lg"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <MdAttachMoney />
            Amount
          </label>
          <input 
            type="number"
            placeholder="Amount"
            className="w-full px-3 py-2 border rounded-lg"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <BsCalendarDate />
            Date
          </label>
          <input 
            type="date"
            className="w-full px-3 py-2 border rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button
          onClick={handleAddExpense}
          className="w-full bg-blue-600 text-white py-2 rounded-lg mt-2"
        >
          Add Expense
        </button>
      </div>
    </div>
  );
}

export default AddExpense;