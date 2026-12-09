const AboutSection = ({ data }) => {
    return (
        <section className="py-16 px-8 max-w-6xl mx-auto">

            <h2 className="text-3xl font-bold mb-5">
                {data.heading}
            </h2>

            <p className="text-gray-600 leading-7">
                {data.description}
            </p>

        </section>
    );
};

export default AboutSection;