const VenueSection = ({ data }) => {
    return (
        <section className="bg-gray-100 py-16 px-8">

            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl font-bold mb-5">
                    {data.heading}
                </h2>

                <p>{data.venueName}</p>

                <p className="text-gray-600 mt-2">
                    {data.address}
                </p>

            </div>

        </section>
    );
};

export default VenueSection;