import React from 'react'
import './App.css'
import Nav from './comp/header'
import Foot from './comp/foot'
export default function App() {
  return (
    <>

      <Nav></Nav>

      <img src="img1.jpg" className="img-fluid"   height="450px" alt="hope" /> 

      <Foot></Foot>
    </>
  )
}
