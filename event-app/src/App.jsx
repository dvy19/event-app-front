import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom'

import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import CreateEvent from './pages/CreateEvent'
import CreateForm from './pages/CreateForm'
import TestPage from './pages/TestPage'
import LandingPageEditor from './components/landingPage/LandingPageEditor'
import BookTicketForm from './components/BookTicketForm'
import BookTicket from './pages/BookTicket'
import AllEvent from './pages/AllEvent'
import GetEventForm from './pages/GetEventForm'
import EventLandingPage from './pages/EventLandingpage'

const App = () => {
  return (
    <div>

      <BrowserRouter >

      <Routes>


        <Route path='/register' element={<Register/>}/>
        <Route path='/' element={<Login/>}/>

        <Route path='/home' element={<Home/>}/>

        <Route path='/create-event' element={<CreateEvent/>}/>

        <Route path='/create-form/:eventId' element={<CreateForm/>}/>

        <Route path='/all-event' element={<AllEvent/>}/>




        <Route path='/test-page' element={<TestPage/>}/>

        <Route path='/landing-page-editor/:eventId' element={<LandingPageEditor/>}/>

        <Route path='/test-landing/:slug' element={<EventLandingPage/>}/>

        <Route path='/get-form' element={<GetEventForm/>}/>

        <Route path='/book-ticket/:id' element={<GetEventForm/>}/>

















        </Routes>

        </BrowserRouter>
      
    </div>
  )
}

export default App
