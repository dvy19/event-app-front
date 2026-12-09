
const FormField = ({ field, value, onChange }) => {

    switch (field.type) {

        case "text":
            return (
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500"> *</span>}
                    </label>

                    <input
                        type="text"
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            );

        case "dropdown":
            return (
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500"> *</span>}
                    </label>

                    <select
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                        required={field.required}
                        className="w-full border rounded-lg px-3 py-2 bg-white"
                    >
                        <option value="">Select an option</option>

                        {field.options.map((option, index) => (
                            <option key={index} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>
            );

        case "checkbox":
            return (
                <div className="mb-4">
                    <p className="text-sm font-medium mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500"> *</span>}
                    </p>

                    <div className="space-y-2">
                        {field.options.map((option, index) => (
                            <label key={index} className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={(value || []).includes(option)}
                                    onChange={(e) => {
                                        const currentValues = value || [];

                                        const updatedValues = e.target.checked
                                            ? [...currentValues, option]
                                            : currentValues.filter(v => v !== option);

                                        onChange(updatedValues);
                                    }}
                                    className="accent-blue-600"
                                />

                                <span className="text-sm">{option}</span>
                            </label>
                        ))}
                    </div>
                </div>
            );

        default:
            return null;
    }
};

export default FormField;
