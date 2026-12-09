import TemplateOne from "../../templates/template1";

const LandingPagePreview = ({ config }) => {
    return (
        <div className="w-full">
            <TemplateOne config={config} />
        </div>
    );
};

export default LandingPagePreview;