import api from "../api/api"
import {endpoints} from '../api/endpoints'
export const authService={

    register:async(formData)=>{

        const data=new FormData()

        data.append("name" , formData.name)
        data.append("email" , formData.email)
        data.append("phone" , formData.phone)
        data.append("description" , formData.description)
        data.append("password" , formData.password)

        if(formData.logo){
            data.append("logo" , formData.logo)
        }

    const response= await api.post(endpoints.REGISTER, data , {
         headers: {
                "Content-Type": "multipart/form-data"
            }
    })

        return response.data
    },

    login:async(req , res)=>{

        const data=await api.post(endpoints.LOGIN , req)

        return data.data
    }
}