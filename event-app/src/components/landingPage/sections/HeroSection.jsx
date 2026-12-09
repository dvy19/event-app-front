const HeroSection = ({ data }) => {
    return (
        <section className="w-full min-h-[450px] bg-gray-900 text-white flex items-center justify-center">
            <div className="text-center max-w-3xl px-6">

                {data.banner && (
                    <img
                        src={data.banner}
                        alt="Event banner"
                        className="w-full h-48 object-cover mb-6 rounded-xl"
                    />
                )}

                <h1 className="text-5xl font-bold mb-4">
                    {data.heading}
                </h1>

                <p className="text-lg text-gray-300">
                    {data.description}
                </p>

                <button className="mt-6 bg-blue-600 px-6 py-3 rounded-lg">
                    {data.buttonText}
                </button>

            </div>
        </section>
    );
};

export default HeroSection;