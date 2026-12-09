const AboutSection = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/80 p-8 md:p-14 shadow-sm">
                
                <div className="flex items-center gap-3 mb-5">
                    <span className="h-1.5 w-10 rounded-full bg-indigo-600" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                        About the Event
                    </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                    {data.heading}
                </h2>

                <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-4xl whitespace-pre-line">
                    {data.description}
                </p>

            </div>
        </section>
    );
};

export default AboutSection;
