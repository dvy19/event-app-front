
export const endpoints={

    REGISTER:"organization/register",
    LOGIN:"organization/login",

    CREATE_EVENT:"event/create-event",

    GET_MY_EVENTS:'event/get-my-events',

    CREATE_LANDING_PAGE:(eventId)=>`event/create-landing-page/${eventId}`,

    GET_AN_EVENT:(slug)=>`event/public/${slug}`,

    GET_LANDING_PAGE:(slug)=>`event/public-landing/${slug}`,

    CREATE_FORM:"event/create-form",

    GET_FORM_BY_EVENT:(eventId)=>`event/get-form-by-event/${eventId}`,

    BOOK_TICKET:"event/book",

    GET_EVENT_STATS:"event/event-stats"

    
}