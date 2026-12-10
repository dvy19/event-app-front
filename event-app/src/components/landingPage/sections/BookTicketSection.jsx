
import React from "react";

const BookTicketsSection = ({ event, onBookClick }) => {

    if (!event) return null;

    const totalSeatsLeft = event.ticketCategories?.reduce(
        (total, ticket) => total + ticket.quantityLeft,
        0
    ) || 0;

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    return (
        <section className="py-20 px-6 md:px-8 max-w-6xl mx-auto">

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200 p-8 md:p-12 shadow-sm">

                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                        Register for this Event
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Choose your ticket category and secure your spot.
                    </p>
                </div>

                {/* Registration Dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

                    <div className="bg-white border border-slate-200 rounded-xl p-5">
                        <p className="text-sm text-slate-500 mb-2">
                            Registration Starts
                        </p>

                        <p className="font-semibold text-slate-900">
                            {formatDate(event.registrationStart)}
                        </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-5">
                        <p className="text-sm text-slate-500 mb-2">
                            Registration Ends
                        </p>

                        <p className="font-semibold text-slate-900">
                            {formatDate(event.registrationEnd)}
                        </p>
                    </div>

                </div>

                {/* Ticket Categories */}
                <div className="mb-8">

                    <h3 className="text-lg font-bold text-slate-900 mb-4">
                        Available Tickets
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {event.ticketCategories?.map((ticket) => (

                            <div
                                key={ticket._id}
                                className="bg-white border border-slate-200 rounded-xl p-5"
                            >

                                <h4 className="font-semibold text-slate-900 text-lg">
                                    {ticket.name}
                                </h4>

                                <div className="flex justify-between items-center mt-4">

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Total Tickets
                                        </p>

                                        <p className="font-semibold text-slate-800">
                                            {ticket.quantity}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Seats Left
                                        </p>

                                        <p className={`font-semibold ${
                                            ticket.quantityLeft > 0
                                                ? "text-green-600"
                                                : "text-red-500"
                                        }`}>
                                            {ticket.quantityLeft}
                                        </p>
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>
                </div>

                {/* Total Availability */}
                <div className="flex justify-between items-center bg-indigo-50 rounded-xl p-5 mb-8">

                    <span className="text-sm font-medium text-slate-700">
                        Total Seats Remaining
                    </span>

                    <span className="text-xl font-bold text-indigo-700">
                        {totalSeatsLeft}
                    </span>

                </div>

                {/* Booking Button */}
                <div className="text-center">

                    <button
                        type="button"
                        onClick={onBookClick}
                        disabled={totalSeatsLeft === 0}
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 disabled:bg-slate-400 disabled:cursor-not-allowed active:scale-[0.99] transition-all duration-200 cursor-pointer"
                    >
                        {totalSeatsLeft > 0
                            ? "Book Tickets Now"
                            : "Sold Out"}
                    </button>

                </div>

            </div>

        </section>
    );
};

export default BookTicketsSection;
