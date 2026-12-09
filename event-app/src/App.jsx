import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom'

import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import CreateEvent from './pages/CreateEvent'
import CreateForm from './pages/CreateForm'
const App = () => {
  return (
    <div>

      <BrowserRouter >

      <Routes>


        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>

        <Route path='/home' element={<Home/>}/>

        <Route path='/create-event' element={<CreateEvent/>}/>

        <Route path='/create-form' element={<CreateForm/>}/>






        </Routes>

        </BrowserRouter>
      
    </div>
  )
}

export default App
