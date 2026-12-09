const defaultLandingConfig = {
    
    template: "template1",

    sections: [
        {
            id: "hero",
            type: "hero",
            title: "Welcome to Our Event",
            description: "Join us for an amazing experience.",
            banner: "",
            buttonText: "Register Now"
        },
        {
            id: "about",
            type: "about",
            title: "About the Event",
            description: "Add information about your event here."
        },
        {
            id: "venue",
            type: "venue",
            title: "Event Venue",
            venueName: "Convention Center",
            address: "New Delhi, India"
        },
        {
            id: "contact",
            type: "contact",
            title: "Contact Us",
            email: "contact@example.com",
            phone: "+91 9876543210"
        }
    ]
};

export default defaultLandingConfig;