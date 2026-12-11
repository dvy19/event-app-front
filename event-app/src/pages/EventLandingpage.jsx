import { useEffect, useState } from "react";
import eventService from "../services/eventService";

import HeroSection from "../components/landingPage/sections/HeroSection";

import ContactSection from "../components/landingPage/sections/ContacSection";

import VenueSection from "../components/landingPage/sections/VenueSection";

import AboutSection from "../components/landingPage/sections/AboutSection";
import BookTicketsSection from "../components/landingPage/sections/BookTicketSection";
import { useNavigate, useParams } from "react-router";

const EventLandingPage = () => {

    const navigate=useNavigate()

    const {slug}=useParams()

    const [event, setEvent] = useState(null);
    const [sections, setSections] = useState([]);

    useEffect(() => {
        const fetchLandingPage = async () => {
            try {
                console.log(slug)
                const response = await eventService
                .getPublicLanding(
                    slug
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
            {sections.map((section) => {

                switch (section.type) {

                    case "hero":
                        return (
                            <HeroSection
                                key={section.id}
                                 data={{
                                      ...section,
                                      name: event.name,
                                      category: event.category,
                                      banner: event.banner,
                                      organizerName: event.organizerName
                                  }}
                            />
                        );

                    case "about":
                        return (
                            <AboutSection
                                key={section.id}
                                data={{
                                    ...section,
                                    description: section.description || event.description
                                }}
                            />
                        );

                    case "venue":
                        return (
                            <VenueSection
                                key={section.id}
                                data={{
                                    ...section,
                                    venueName: event.venue,
                                    address: event.location
                                }}
                            />
                        );

                    case "contact":
                        return (
                            <ContactSection
                                key={section.id}
                                data={{
                                    ...section,
                                    email: event.contactEmail,
                                    phone: event.contactPhone
                                }}
                            />
                        );


                    default:
                        return null;
                }
            })}

            <BookTicketsSection
                event={event}
                onBookClick={()=>navigate(`/book-ticket/${event._id}`)}
            />
        </div>
    );
};

export default EventLandingPage;