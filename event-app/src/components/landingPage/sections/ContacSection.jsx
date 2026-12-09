const ContactSection = ({ data }) => {
    return (
        <section className="py-16 px-8 max-w-6xl mx-auto">

            <h2 className="text-3xl font-bold mb-5">
                {data.heading}
            </h2>

            <p>Email: {data.email}</p>

            <p>Phone: {data.phone}</p>

        </section>
    );
};

export default ContactSection;