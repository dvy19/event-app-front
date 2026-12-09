const BookTicketsSection = ({ onBookClick }) => {
    
    return (
        <section className="py-20 px-6 md:px-8 max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/80 p-8 md:p-14 shadow-sm text-center">
                <div className="flex justify-center">
                    <button
                        type="button"
                        onClick={onBookClick}
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 active:scale-[0.99] transition-all duration-200 cursor-pointer"
                    >
                        Book Tickets Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BookTicketsSection;
