
const FieldPalette = ({ onAddField }) => {

    const fieldTypes = [
        { type: "text", label: "Text Input", icon: "Type" },
        { type: "dropdown", label: "Dropdown", icon: "List" },
        { type: "checkbox", label: "Checkbox", icon: "CheckSquare" }
    ];

    return (
        <div className="bg-white border rounded-xl p-4">

            <h2 className="font-semibold text-lg mb-4">
                Add Fields
            </h2>

            <div className="space-y-3">

                {fieldTypes.map(item => (
                    <button
                        key={item.type}
                        onClick={() => onAddField(item.type)}
                        className="w-full flex items-center justify-between
                        border rounded-lg p-3 text-sm
                        hover:border-blue-500 hover:bg-blue-50 transition"
                    >
                        <span>{item.label}</span>
                        <span className="text-blue-600 font-bold">+</span>
                    </button>
                ))}

            </div>

        </div>
    );
};

export default FieldPalette;
