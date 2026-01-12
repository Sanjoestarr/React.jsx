import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import MainLayout from '../layout/MainLayout'
import About from '../pages/About'

const AppRouter = () => {
  return (
    <Routes>
        <Route element={<MainLayout/>}>
            <Route index element={<Home />}/>
            <Route path='/about' element={<About/>}/>
        </Route>
    </Routes>
  )
}

export default AppRouter