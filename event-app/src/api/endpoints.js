
export const endpoints={

    REGISTER:"organization/register",
    LOGIN:"organization/login",

    CREATE_EVENT:"event/create-event",

    CREATE_LANDING_PAGE:(eventId)=>`/create-landing-page/${eventId}`
}