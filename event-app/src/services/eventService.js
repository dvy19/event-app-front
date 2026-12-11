
import api from "../api/api"
import {endpoints} from '../api/endpoints'

const eventService={

    createEvent:async(formData)=>{

        const data=new FormData();

        data.append("name" , formData.name)
        data.append("description" , formData.description)
        data.append("category" , formData.category)
        data.append("date" , formData.date)
        data.append("startTime" , formData.startTime)
        data.append("endTime" , formData.endTime)
        data.append("eventType" , formData.eventType)

        data.append("venue" , formData.venue)
        data.append("organizerName" , formData.organizerName)
        data.append("contactEmail" , formData.contactEmail)
        data.append("contactPhone" , formData.contactPhone)

        data.append("registrationStart" , formData.registrationStart)
        data.append("registrationEnd" , formData.registrationEnd)

        data.append("seatsAvailable" , formData.seatsAvailable)
        


        data.append(
            "ticketCategories",
            JSON.stringify(formData.ticketCategories)
        );

        if(formData.banner){
            data.append("banner" , formData.banner)
        }

        const response=await api.post(endpoints.CREATE_EVENT , data , {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

        return response.data

    },


    createLandingPage:async(eventId , req)=>{

        const data=await api.post(`${endpoints.CREATE_LANDING_PAGE(eventId)}` , req)

        return data.data
    },


    getAnEvent:async(slug)=>{
        const data=await api.get(`${endpoints.GET_AN_EVENT(slug)}`)

        return data.data
    },

    getPublicLanding:async(slug)=>{

        const data=await api.get(`${endpoints.GET_LANDING_PAGE(slug)}`)

        return data.data
    },


    createForm:async(req , res)=>{

        const data=await api.post(endpoints.CREATE_FORM , req)

        return data.data
    },

    getEventForm:async(eventId)=>{

        const data=await api.get(`${endpoints.GET_FORM_BY_EVENT(eventId)}`)

        return data.data
    },

    bookTicker:async(req)=>{

        const data=await api.post(endpoints.BOOK_TICKET , req)
        return data.data
    },


    getEventStats:async()=>{
        const data=await api.get(endpoints.GET_EVENT_STATS)

        return data.data
    },


    getMyEvents:async()=>{

        const data=await api.get(endpoints.GET_MY_EVENTS)

        return data.data
    }
}

export default eventService