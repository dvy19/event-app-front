const ContactSection = ({ data }) => {
    
    if (!data) return null;

    return (
        <section className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/80 p-8 md:p-14 shadow-sm">
                
                {/* Subtle Decorative Accent */}
                <div className="flex items-center gap-3 mb-5">
                    <span className="h-1.5 w-10 rounded-full bg-indigo-600" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                        Get in Touch
                    </span>
                </div>

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
                    {data.heading}
                </h2>

                {/* Contact Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Email Card */}
                    {data.email && (
                        <a
                            href={`mailto:${data.email}`}
                            className="group flex items-start gap-4 rounded-2xl bg-white p-6 border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Email Us
                                </p>
                                <p className="text-base md:text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors break-all">
                                    {data.email}
                                </p>
                            </div>
                        </a>
                    )}

                    {/* Phone Card */}
                    {data.phone && (
                        <a
                            href={`tel:${data.phone}`}
                            className="group flex items-start gap-4 rounded-2xl bg-white p-6 border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all duration-200"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Call Us
                                </p>
                                <p className="text-base md:text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                    {data.phone}
                                </p>
                            </div>
                        </a>
                    )}

                </div>
            </div>
        </section>
    );
};

export default ContactSection;
