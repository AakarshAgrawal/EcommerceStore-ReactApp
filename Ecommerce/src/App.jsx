import { useState } from 'react'
import HomePage from './Components/HomePage'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
function App() {

  return (
    <BrowserRouter>
    <HomePage/>
    </BrowserRouter>
  )
}
export default App
