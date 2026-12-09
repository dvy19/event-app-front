import defaultLandingConfig from "../defaultLandingConfig";
import LandingPagePreview from "../components/landingPage/LandingPagePreview";

const TestPage = () => {
    return (
        <LandingPagePreview config={defaultLandingConfig} />
    );
};

export default TestPage;