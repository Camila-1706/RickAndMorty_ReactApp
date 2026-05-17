import React from 'react'
import Header from './Components/Header/Header'
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Characters from './Pages/Characters/Characters'
import Filter from './Pages/Filter/Filter'
import NotFound from './Pages/NotFound/NotFound'
import CharacterDetails from './Pages/CharacterDetails/CharacterDetails'

function App() {

  return (

    <Router>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/characters/:id" element={<CharacterDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </Router>
  )
}

export default App
