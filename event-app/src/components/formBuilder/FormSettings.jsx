
const FormSettings = ({
    formTitle,
    setFormTitle,
    formDescription,
    setFormDescription
}) => {

    return (
        <div className="bg-white border rounded-xl p-4 space-y-4">

            <h2 className="font-semibold text-lg">
                Form Details
            </h2>

            <div>
                <label className="block text-sm font-medium mb-2">
                    Form Title
                </label>

                <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter form title"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">
                    Description
                </label>

                <textarea
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={3}
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe your form..."
                />
            </div>

        </div>
    );
};

export default FormSettings;
