import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddCar from './components/AddCar'
import HomePage from './components/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewCar from './components/ViewCar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path="/"element={<AddCar/>}/>
      <Route path="/home"element={<HomePage/>}/>
      <Route path="/view"element={<ViewCar/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
