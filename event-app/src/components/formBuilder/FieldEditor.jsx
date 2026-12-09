
const FieldEditor = ({ field, onUpdate }) => {

    const updateProperty = (key, value) => {
        onUpdate(field.id, {
            ...field,
            [key]: value
        });
    };

    const updateOption = (index, value) => {
        const updatedOptions = [...field.options];
        updatedOptions[index] = value;

        updateProperty("options", updatedOptions);
    };

    const addOption = () => {
        updateProperty("options", [
            ...field.options,
            `Option ${field.options.length + 1}`
        ]);
    };

    const removeOption = (index) => {
        const updatedOptions = field.options.filter(
            (_, i) => i !== index
        );

        updateProperty("options", updatedOptions);
    };

    return (
        <div className="bg-gray-50 border rounded-lg p-4 mt-3 space-y-4">

            <div>
                <label className="block text-sm font-medium mb-1">
                    Field Label
                </label>

                <input
                    type="text"
                    value={field.label}
                    onChange={(e) =>
                        updateProperty("label", e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2"
                />
            </div>

            {field.type === "text" && (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Placeholder
                    </label>

                    <input
                        type="text"
                        value={field.placeholder}
                        onChange={(e) =>
                            updateProperty("placeholder", e.target.value)
                        }
                        className="w-full border rounded-lg px-3 py-2"
                    />
                </div>
            )}

            <label className="flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) =>
                        updateProperty("required", e.target.checked)
                    }
                />
                Required field
            </label>

            {(field.type === "dropdown" || field.type === "checkbox") && (
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Options
                    </label>

                    <div className="space-y-2">

                        {field.options.map((option, index) => (
                            <div key={index} className="flex gap-2">

                                <input
                                    type="text"
                                    value={option}
                                    onChange={(e) =>
                                        updateOption(index, e.target.value)
                                    }
                                    className="flex-1 border rounded-lg px-3 py-2"
                                />

                                <button
                                    type="button"
                                    onClick={() => removeOption(index)}
                                    className="px-3 text-red-500 hover:bg-red-50 rounded-lg"
                                >
                                    Remove
                                </button>

                            </div>
                        ))}

                    </div>

                    <button
                        type="button"
                        onClick={addOption}
                        className="mt-3 text-sm text-blue-600 hover:underline"
                    >
                        + Add Option
                    </button>

                </div>
            )}

        </div>
    );
};

export default FieldEditor;
