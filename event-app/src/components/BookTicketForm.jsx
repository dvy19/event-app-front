
import React from "react";

const BookTicketForm = (props) => {

    //if (!event) return null;

    const { event, value, onChange } = props;

    console.log("Props received:", props);
    
    console.log("BookTicketForm value:", value);
    console.log("Event:", event);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const registrationEnd = new Date(event.registrationEnd);
    registrationEnd.setHours(0, 0, 0, 0);

    const registrationEnded = today > registrationEnd;

    const categories = event.ticketCategories || [];

    const selectedTicket = categories.find(
        ticket => ticket._id === value.ticketCategory
    );

    

    const seatsLeft = selectedTicket?.quantityLeft ?? 0;

    const totalSeatsLeft = categories.reduce(
        (total, ticket) => total + (ticket.quantityLeft ?? 0),
        0
    );

    if (registrationEnded) {
        return (
            <div className="p-6 text-center bg-red-50 rounded-2xl border border-red-100">
                <h2 className="text-xl font-bold text-red-600">
                    Registration Ended
                </h2>
                <p className="text-gray-600 mt-2">
                    The registration deadline for this event has passed.
                </p>
            </div>
        );
    }

    if (totalSeatsLeft === 0) {
        return (
            <div className="p-6 text-center bg-slate-50 rounded-2xl border">
                <h2 className="text-xl font-bold text-slate-700">
                    Sold Out
                </h2>
                <p className="text-gray-500 mt-2">
                    All tickets for this event have been booked.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-6">

            <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Book Your Tickets
                </h2>

                <p className="text-sm text-slate-500">
                    Select your preferred ticket category and quantity.
                </p>
            </div>

            {/* Ticket Category */}
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Ticket Category
                </label>

                <select
                    value={value.ticketCategory}
                    onChange={(e) =>
                        onChange({
                            ticketCategory: e.target.value,
                            quantity: 1
                        })
                    }
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="">Select ticket category</option>

                    {categories.map(ticket => (
                        <option
                            key={ticket._id}
                            value={ticket._id}
                            disabled={ticket.quantityLeft === 0}
                        >
                            {ticket.name}
                            {ticket.quantityLeft === 0
                                ? " (Sold Out)"
                                : ` (${ticket.quantityLeft} left)`}
                        </option>
                    ))}
                </select>
            </div>

            {/* Seats Left */}
            {selectedTicket && (
                <div className="bg-indigo-50 rounded-xl p-4 flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700">
                        Seats Left
                    </span>

                    <span className="font-bold text-indigo-700">
                        {seatsLeft}
                    </span>
                </div>
            )}

            {/* Quantity */}
            <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Number of Tickets
                </label>

                <input
                    type="number"
                    min="1"
                    max={seatsLeft}
                    value={value.quantity}
                    disabled={!selectedTicket || seatsLeft === 0}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            quantity: Number(e.target.value)
                        })
                    }
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                />
            </div>

        </section>
    );
};

export default BookTicketForm;
