import { useState } from 'react'
import './App.css'
import Description from './pages/Description'
import {HashRouter, BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductsDetails from './pages/ProductsDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Description />} />
        <Route path='/products-details' element={<ProductsDetails/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
