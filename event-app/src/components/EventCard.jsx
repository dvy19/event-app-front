import React from 'react';

const EventCard = ({ event , onClick }) => {

  const { name, banner, category, startDate, endDate, organizer } = event;

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="w-[340px] rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-200 font-sans"

    onClick={onClick}
    
    >

      <div className="relative h-44 w-full bg-gray-100">
        <img
          src={banner || 'https://via.placeholder.com/400x200?text=Event+Banner'}
          alt={name}
          className="w-full h-full object-cover block"
        />
        <span className="absolute top-3 right-3 bg-gray-900/85 text-white px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          {category}
        </span>
      </div>


      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 leading-snug mb-3">
          {name}
        </h3>

        <div className="flex flex-col gap-1 text-sm text-gray-600 mb-4">
          <span>
            <strong className="text-gray-800">Starts:</strong> {formatDate(startDate)}
          </span>
          <span>
            <strong className="text-gray-800">Ends:</strong> {formatDate(endDate)}
          </span>
        </div>


        <div className="pt-3 border-t border-gray-100 text-xs text-gray-500">
          Organized by <strong className="text-gray-700 font-semibold">{organizer}</strong>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
