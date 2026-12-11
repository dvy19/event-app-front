import HeroSection from "../components/landingPage/sections/HeroSection";
import AboutSection from "../components/landingPage/sections/AboutSection";
import VenueSection from "../components/landingPage/sections/VenueSection";
import ContactSection from '../components/landingPage/sections/ContacSection'
import BookTicketSection from '../components/BookTicketForm'

const sectionComponents = {
    hero: HeroSection,
    about: AboutSection,
    venue: VenueSection,
    contact: ContactSection,
    bookTicket:BookTicketSection,
};

const TemplateOne = ({ config }) => {
    return (
        <div>
            {config.sections.map((section) => {
                const Component = sectionComponents[section.type];

                if (!Component) return null;

                return (
                    <Component
                        key={section.id}
                        data={section}
                    />
                );
            })}
        </div>
    );
};

export default TemplateOne;