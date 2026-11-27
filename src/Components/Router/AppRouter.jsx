// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Routes, Route } from 'react-router-dom'
// componentes
// import DetalleAlumno from '../Pages/DetalleAlumno'
import Home from '../Home/Home'
import Caso from '../Caso/Caso'
import { VisorProvider } from '../Visor/Visor'
import IdiomaProvider from '../../i18n/IdiomaProvider'
// import Navbar from '../Navbar/Navbar'


const AppRouter = () => {
  return (
    <IdiomaProvider>
      <VisorProvider>
        <Routes>
          <Route exact path='/' element={<Home />} />
          <Route path='/proyectos/:id' element={<Caso />} />
        </Routes>
      </VisorProvider>
    </IdiomaProvider>
  )
}

export default AppRouter
