import { useState } from "react";
import defaultLandingConfig from "../../defaultLandingConfig";
import SectionManager from "./SectionManager";
import SectionEditor from "./SectionEditor";
import LandingPagePreview from "./LandingPagePreview";
import eventService from "../../services/eventService";
import { useNavigate, useParams } from "react-router-dom";

const LandingPageEditor = () => {

    const { eventId } = useParams();

    console.log(eventId);

    const [config, setConfig] = useState(defaultLandingConfig);

    const [selectedSection, setSelectedSection] = useState(null);

    const navigate=useNavigate()
    const handleSave = async () => {
        try {
            const response = await eventService.
            createLandingPage(eventId, {
                template: config.template,
                config: config
            });

            console.log(response);
            alert("Landing page saved successfully! Continue to form creation.");

            navigate(`/create-form/${eventId}`)

            


        } catch (error) {
            console.error(error);
            alert("Failed to save landing page.");
        }
    };

    const updateSection = (id, field, value) => {
        setConfig(prev => ({
            ...prev,
            sections: prev.sections.map(section =>
                section.id === id
                    ? { ...section, [field]: value }
                    : section
            )
        }));
    };

    const activeSection = config.sections.find(
        section => section.id === selectedSection
    );

    return (
        <div className="p-6">

            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-bold">
                    Landing Page Builder
                </h1>

                <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Save Landing Page
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="space-y-6">

                    <SectionManager
                        sections={config.sections}
                        setConfig={setConfig}
                        selectedSection={selectedSection}
                        setSelectedSection={setSelectedSection}
                    />

                    <SectionEditor
                        section={activeSection}
                        updateSection={updateSection}
                    />

                </div>

                <LandingPagePreview config={config} />

            </div>

        </div>
    );
};

export default LandingPageEditor;