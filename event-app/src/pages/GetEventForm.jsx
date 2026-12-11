
import React, { useEffect, useState } from "react";
import eventService from "../services/eventService";
import RegistrationField from "../components/registrations/RegistrationField";
import BookTicketForm from "../components/BookTicketForm";
import { useParams } from "react-router";

const GetEventForm = () => {


    const {id}=useParams()

        console.log(id)


    const [form, setForm] = useState(null);
    const [event, setEvent] = useState(null);
    const [responses, setResponses] = useState({});
    const [ticketSelection, setTicketSelection] = useState({
        ticketCategory: "",
        quantity: 1
    });

    const [loading, setLoading] = useState(true);

    const getForm = async () => {
        try {
            const data = await eventService.getEventForm(
                id
            );

            if (data.success) {
                setForm(data.form);
                setEvent(data.event);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getForm();
    }, []);

    const handleChange = (fieldId, value) => {
        setResponses(prev => ({
            ...prev,
            [fieldId]: value
        }));
    };

    const handleBookingSubmit = async (e) => {
            e.preventDefault();

            try {
                const payload = {
                    eventId: event._id,
                    ticketCategory: ticketSelection.ticketCategory,
                    quantity: Number(ticketSelection.quantity),
                    registrationDetails: responses
                };

                const result = await eventService.bookTicker(payload);

                console.log(result);

            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

    if (loading) return <p>Loading form...</p>;

    if (!form || !event) {
        return <p>Registration form unavailable.</p>;
    }

    console.log("Parent state:", {
        event,
        ticketSelection,
        setTicketSelection
    });

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md">

            <h2 className="text-2xl font-bold mb-2">
                {form.title}
            </h2>

            <p className="text-gray-500 mb-6">
                {form.description}
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-6">

               
                <BookTicketForm
                    event={event}
                    value={ticketSelection}
                    onChange={setTicketSelection}
                />

                {/* Registration Details */}
                <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">
                        Registration Details
                    </h3>

                    {form.fields.map((field) => (
                        <RegistrationField
                            key={field.id}
                            field={field}
                            value={responses[field.id]}
                            onChange={(value) =>
                                handleChange(field.id, value)
                            }
                        />
                    ))}
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                    Confirm Booking
                </button>

            </form>
        </div>
    );
};

export default GetEventForm;
