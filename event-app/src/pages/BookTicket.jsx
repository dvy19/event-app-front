import React from 'react'
import BookTicketForm from '../components/BookTicketForm'

import { useState , useEffect } from 'react';

import eventService from '../services/eventService';

const BookTicket = () => {

  const [event, setEvent] = useState(null);
    const [sections, setSections] = useState([]);

    useEffect(() => {
        const fetchLandingPage = async () => {
            try {
                const response = await eventService
                .getPublicLanding(
                    "sunday-zoo-visit"
                );

                console.log(response.event)
                setEvent(response.event);
                setSections(
                    response.landingPage.config.sections
                );

            } catch (error) {
                console.log(error.response?.data?.message);
            }
        };

        fetchLandingPage();
    }, []);

    if (!event) return <p>Loading...</p>;

  return (
    <div>

        <BookTicketForm
            event={event}
            //onSubmit={handleTicketBooking}
        />   
    </div>
  )
}

export default BookTicket
