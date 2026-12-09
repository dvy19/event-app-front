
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
    }
}

export default eventService