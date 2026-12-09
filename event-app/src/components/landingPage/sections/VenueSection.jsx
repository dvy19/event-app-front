const VenueSection = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/80 p-8 md:p-14 shadow-sm">

                {/* Subtle Decorative Accent */}
                <div className="flex items-center gap-3 mb-5">
                    <span className="h-1.5 w-10 rounded-full bg-indigo-600" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                        Event Location
                    </span>
                </div>

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
                    {data.heading}
                </h2>

                {/* Venue Details Card */}
                {(data.venueName || data.address) && (
                    <div className="flex items-start gap-4 rounded-2xl bg-white p-6 md:p-7 border border-slate-200/80 shadow-2xs max-w-2xl">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>

                        <div className="min-w-0">
                            {data.venueName && (
                                <p className="text-lg md:text-xl font-bold text-slate-900">
                                    {data.venueName}
                                </p>
                            )}
                            {data.address && (
                                <p className="text-sm md:text-base text-slate-600 mt-1.5 leading-relaxed whitespace-pre-line">
                                    {data.address}
                                </p>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
};

export default VenueSection;
