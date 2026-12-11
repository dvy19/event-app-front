
import { useState } from "react";
import FormField from "./FormField";
import FieldPalette from "./FieldPalette";
import FormPreview from "./FormPreview";
import FieldEditor from "./FieldEditor";
import FormSettings from "./FormSettings";
import eventService from "../../services/eventService";
import { useNavigate } from "react-router";

const FormBuilder = ({eventId}) => {

    const [fields, setFields] = useState([]);

    const [formTitle, setFormTitle] = useState("Untitled Form");
    const [formDescription, setFormDescription] = useState("");

    const navigate=useNavigate()

    const addField = (type) => {

        const newField = {
            id: crypto.randomUUID(),
            type,
            label: "Untitled Field",
            placeholder: "",
            required: false,
            options: type === "dropdown" || type === "checkbox"
                ? ["Option 1", "Option 2"]
                : []
        };

        setFields(prev => [...prev, newField]);
    };

    const removeField = (id) => {
        setFields(prev => prev.filter(field => field.id !== id));
    };

    const updateField = (id, updatedField) => {
    setFields(prev =>
        prev.map(field =>
            field.id === id ? updatedField : field
        )
    );
};

    const handleSubmit = async () => {
    try {
        const payload = {
            title: formTitle,
            description: formDescription,
            fields: fields,
            eventId: eventId
        };

        console.log("Payload:", payload);

        const data = await eventService.createForm(payload);

        console.log(data);

        const slug = localStorage.getItem("slug")

        navigate(`/test-landing/${slug}`)

        

            
        }
        catch(err){
            console.log(err)
        }
    }

   return (
    <div className="min-h-screen bg-gray-100 p-6">

        <div className="max-w-7xl mx-auto">

            <h1 className="text-2xl font-bold mb-6">
                Dynamic Form Builder
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Panel */}

                <div className="lg:col-span-5 space-y-6">

                    <FormSettings
                        formTitle={formTitle}
                        setFormTitle={setFormTitle}
                        formDescription={formDescription}
                        setFormDescription={setFormDescription}
                    />


                    <FieldPalette onAddField={addField} />

                    <div className="bg-white border rounded-xl p-4">

                        <h2 className="font-semibold text-lg mb-4">
                            Configure Fields
                        </h2>

                        {fields.length === 0 && (
                            <p className="text-sm text-gray-400">
                                Add a field to configure it.
                            </p>
                        )}

                        {fields.map(field => (
                            <div key={field.id} className="mb-5">

                                <div className="flex justify-between items-center mb-2">

                                    <span className="text-sm font-medium">
                                        {field.label}
                                    </span>

                                    <button
                                        onClick={() => removeField(field.id)}
                                        className="text-sm text-red-500"
                                    >
                                        Delete
                                    </button>

                                </div>

                                <FieldEditor
                                    field={field}
                                    onUpdate={updateField}
                                />

                            </div>
                        ))}

                    </div>

                </div>

                {/* Right Panel */}
                <div className="lg:col-span-7">

    <div className="sticky top-6">

        <FormPreview
            fields={fields}
            formTitle={formTitle}
            formDescription={formDescription}
        />

        {/* Save Configuration Button */}
        <div className="flex justify-end mt-6">

            <button
                onClick={handleSubmit}
                disabled={fields.length === 0}
                className="bg-blue-600 hover:bg-blue-700
                text-white px-6 py-3 rounded-lg
                font-medium disabled:opacity-50"
            >
                Save Form
            </button>

        </div>

    </div>

</div>

            </div>

        </div>

    </div>
    );
};

export default FormBuilder;
