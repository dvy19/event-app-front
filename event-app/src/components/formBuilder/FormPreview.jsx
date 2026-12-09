
import { useState } from "react";
import FormField from "./FormField";

const FormPreview = ({ fields, formTitle, formDescription }) => {

    const [responses, setResponses] = useState({});
    const [errors, setErrors] = useState({});

    const updateResponse = (id, value) => {
        setResponses(prev => ({
            ...prev,
            [id]: value
        }));

        setErrors(prev => ({
            ...prev,
            [id]: ""
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        fields.forEach(field => {
            const value = responses[field.id];

            const isEmpty =
                value === undefined ||
                value === null ||
                value === "" ||
                (Array.isArray(value) && value.length === 0);

            if (field.required && isEmpty) {
                newErrors[field.id] = "This field is required";
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        console.log("Form Responses:", responses);

        alert("Form submitted successfully!");
    };

    return (
        <div className="bg-white border rounded-xl p-6 shadow-sm">

            <div className="mb-6">
                <h2 className="text-2xl font-bold">{formTitle}</h2>
                <p className="text-gray-500 mt-2">{formDescription}</p>
            </div>

            <form onSubmit={handleSubmit}>

                {fields.map(field => (
                    <div key={field.id}>

                        <FormField
                            field={field}
                            value={responses[field.id]}
                            onChange={(value) =>
                                updateResponse(field.id, value)
                            }
                        />

                        {errors[field.id] && (
                            <p className="text-red-500 text-xs -mt-3 mb-4">
                                {errors[field.id]}
                            </p>
                        )}

                    </div>
                ))}

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                    Submit Form
                </button>

            </form>

        </div>
    );
};

export default FormPreview;
