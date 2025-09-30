import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Portfolio from './Portfolio'

function App() {

  return (
      <Router>
    <Routes>
        <Route path='/' element={<Portfolio />}>
          <Route index element={<Portfolio />} />

        </Route>
    </Routes>
      </Router>
  )
}

export default App
