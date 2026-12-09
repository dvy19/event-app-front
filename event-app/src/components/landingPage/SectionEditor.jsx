const SectionEditor = ({ section, updateSection }) => {

    if (!section) {
        return (
            <p className="text-gray-500">
                Select a section to edit its details.
            </p>
        );
    }

    const handleChange = (field, value) => {
        updateSection(section.id, field, value);
    };

    return (
        <div className="border rounded-xl p-5 space-y-4">

            <h2 className="text-xl font-bold capitalize">
                Edit {section.type} Section
            </h2>

            <div>
                <label className="block mb-2 font-medium">
                    Section Title
                </label>

                <input
                    type="text"
                    value={section.title || ""}
                    onChange={(e) =>
                        handleChange("title", e.target.value)
                    }
                    className="w-full border rounded-lg p-2"
                />
            </div>

            {section.type !== "venue" &&
             section.type !== "contact" && (
                <div>
                    <label className="block mb-2 font-medium">
                        Description
                    </label>

                    <textarea
                        value={section.description || ""}
                        onChange={(e) =>
                            handleChange("description", e.target.value)
                        }
                        className="w-full border rounded-lg p-2"
                        rows={4}
                    />
                </div>
            )}

            {section.type === "venue" && (
                <>
                    <div>
                        <label className="block mb-2 font-medium">
                            Venue Name
                        </label>

                        <input
                            value={section.venueName || ""}
                            onChange={(e) =>
                                handleChange("venueName", e.target.value)
                            }
                            className="w-full border rounded-lg p-2"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Address
                        </label>

                        <textarea
                            value={section.address || ""}
                            onChange={(e) =>
                                handleChange("address", e.target.value)
                            }
                            className="w-full border rounded-lg p-2"
                        />
                    </div>
                </>
            )}

            {section.type === "contact" && (
                <>
                    <div>
                        <label className="block mb-2 font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            value={section.email || ""}
                            onChange={(e) =>
                                handleChange("email", e.target.value)
                            }
                            className="w-full border rounded-lg p-2"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Phone
                        </label>

                        <input
                            value={section.phone || ""}
                            onChange={(e) =>
                                handleChange("phone", e.target.value)
                            }
                            className="w-full border rounded-lg p-2"
                        />
                    </div>
                </>
            )}

        </div>
    );
};

export default SectionEditor;