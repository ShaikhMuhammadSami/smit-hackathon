import { useState } from 'react'
import { BrowserRouter as Router , Route,  Routes } from "react-router"
import { Login } from '../components/Login'
import SignUp from '../components/SignUp'
import Home from '../components/Home'
import SearchSection from '../components/SearchSection'
import LandingPage from '../components/LandingPage'

function App() {

  return (
    <>
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Login />}>Go To</Route>
          <Route path='/SignUp' element={<SignUp />}>Go To</Route>
          <Route path='/home' element={<Home />}>Go To</Route>
          <Route path='/searchSection' element={<SearchSection />}>Go To</Route>
          <Route path="/landing" element={<LandingPage />} />
        </Routes>
      </Router>
    </div>
    </>
  )
}

export default App
