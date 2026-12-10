

import { useParams } from "react-router";
import FormBuilder from "../components/formBuilder/FormBuilder";

const CreateForm = () => {

    const {eventId}=useParams()

    return (
        <div>
           <FormBuilder eventId={eventId} />
        </div>
    );
};

export default CreateForm;
