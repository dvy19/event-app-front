const availableSections = [
    { type: "about", label: "About Section" },
    { type: "venue", label: "Venue Section" },
    { type: "contact", label: "Contact Section" },
    { type: "bookTicket", label: "Book Ticket" }

];

const SectionManager = ({
    sections,
    setConfig,
    selectedSection,
    setSelectedSection
}) => {
    
    const addSection = (type) => {

        const newSection = {
            id: crypto.randomUUID(),
            type,
            title: "",
            description: ""
        };

        setConfig(prev => ({
            ...prev,
            sections: [...prev.sections, newSection]
        }));
    };

    const removeSection = (id) => {
        setConfig(prev => ({
            ...prev,
            sections: prev.sections.filter(
                section => section.id !== id
            )
        }));
    };

    return (
        <div className="p-5 space-y-5">

            <h2 className="text-xl font-bold">
                Manage Sections
            </h2>

            <div className="flex flex-wrap gap-3">
                {availableSections.map(section => (
                    <button
                        key={section.type}
                        onClick={() => addSection(section.type)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                    >
                        + {section.label}
                    </button>
                ))}
            </div>

            <div className="space-y-3">
                {sections.map(section => (
                    <div
                        key={section.id}
                        onClick={() => setSelectedSection(section.id)}
                        className={`border rounded-lg p-4 flex justify-between items-center cursor-pointer
                            ${selectedSection === section.id
                                ? "border-blue-600 bg-blue-50"
                                : "hover:bg-gray-50"
                            }`}
                    >
                        <span className="font-medium">
                            {section.title || section.type}
                        </span>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                removeSection(section.id);

                                if (selectedSection === section.id) {
                                    setSelectedSection(null);
                                }
                            }}
                            className="text-red-600"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default SectionManager;