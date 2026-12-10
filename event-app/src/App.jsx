import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom'

import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import CreateEvent from './pages/CreateEvent'
import CreateForm from './pages/CreateForm'
import TestPage from './pages/TestPage'
import LandingPageEditor from './components/landingPage/LandingPageEditor'
import TestLanding from './pages/TestLanding'
import GetEventForm from './pages/GetEventForm'
import BookTicketForm from './components/BookTicketForm'
import BookTicket from './pages/BookTicket'
const App = () => {
  return (
    <div>

      <BrowserRouter >

      <Routes>


        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>

        <Route path='/home' element={<Home/>}/>

        <Route path='/create-event' element={<CreateEvent/>}/>

        <Route path='/create-form/:eventId' element={<CreateForm/>}/>

        <Route path='/test-page' element={<TestPage/>}/>

        <Route path='/landing-page-editor/:eventId' element={<LandingPageEditor/>}/>

        <Route path='/test-landing' element={<TestLanding/>}/>

        <Route path='/get-form' element={<GetEventForm/>}/>

        <Route path='/book-ticket' element={<BookTicket/>}/>

















        </Routes>

        </BrowserRouter>
      
    </div>
  )
}

export default App
