const HeroSection = ({ data }) => {
    if (!data) return null;

    return (
        <section className="relative w-full min-h-[520px] bg-slate-950 text-white flex items-center justify-center overflow-hidden">
            {/* Background Banner & Readability Overlay */}
            {data.banner && (
                <>
                    <img
                        src={data.banner}
                        alt={data.name || "Event banner"}
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950" />
                </>
            )}

            {/* Main Content */}
            <div className="relative z-10 text-center max-w-3xl mx-auto px-6 md:px-8 py-16">
                {data.category && (
                    <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-6">
                        <span className="h-2 w-2 rounded-full bg-indigo-400" />
                        {data.category}
                    </div>
                )}

                {data.name && (
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
                        {data.name}
                    </h1>
                )}

                {data.organizerName && (
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                        Organized by{" "}
                        <span className="font-semibold text-white">
                            {data.organizerName}
                        </span>
                    </p>
                )}
            </div>
        </section>
    );
};

export default HeroSection;
