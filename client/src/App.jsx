import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route} from "react-router-dom";

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
     
    </>
  )
}

export default App
