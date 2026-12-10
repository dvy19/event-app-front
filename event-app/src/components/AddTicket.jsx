import React, { useState } from 'react';

const AddTicket = ({ onAddTicket }) => {
  const [generalQty, setGeneralQty] = useState(0);
  const [vipQty, setVipQty] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      general: Number(generalQty),
      vip: Number(vipQty),
    };

    if (onAddTicket) {
      onAddTicket(data);
    } else {
      console.log(data);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto p-6 bg-white rounded-lg shadow space-y-4"
    >
      <h2 className="text-lg font-bold text-gray-800">Add Tickets</h2>

      {/* General */}
      <div className="flex items-center justify-between">
        <label htmlFor="general" className="font-medium text-gray-700">
          General
        </label>
        <input
          id="general"
          type="number"
          min="0"
          value={generalQty}
          onChange={(e) => setGeneralQty(e.target.value)}
          className="w-24 px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* VIP */}
      <div className="flex items-center justify-between">
        <label htmlFor="vip" className="font-medium text-gray-700">
          VIP
        </label>
        <input
          id="vip"
          type="number"
          min="0"
          value={vipQty}
          onChange={(e) => setVipQty(e.target.value)}
          className="w-24 px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
      >
        Add
      </button>
    </form>
  );
};

export default AddTicket;
