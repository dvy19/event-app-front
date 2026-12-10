
const RegistrationField = ({ field, value, onChange }) => {

    const commonInputClasses =
        "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

    const renderField = () => {

        switch (field.type) {

            case "text":
                return (
                    <input
                        type="text"
                        placeholder={field.placeholder}
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className={commonInputClasses}
                    />
                );

            case "dropdown":
                return (
                    <select
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className={commonInputClasses}
                    >
                        <option value="">Select an option</option>

                        {field.options.map((option, index) => (
                            <option key={index} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                );

            case "checkbox":
                return (
                    <div className="space-y-3">
                        {field.options.map((option, index) => (
                            <label
                                key={index}
                                className="flex items-center gap-3"
                            >
                                <input
                                    type="checkbox"
                                    checked={(value || []).includes(option)}
                                    onChange={(e) => {
                                        const selected = value || [];

                                        const updated = e.target.checked
                                            ? [...selected, option]
                                            : selected.filter(
                                                item => item !== option
                                            );

                                        onChange(updated);
                                    }}
                                />

                                <span>{option}</span>
                            </label>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="space-y-2">
            <label className="block font-medium text-gray-800">
                {field.label}

                {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                )}
            </label>

            {renderField()}
        </div>
    );
};

export default RegistrationField;
