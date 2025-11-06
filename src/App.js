import React from 'react'

import Home from './Home'
import Contact from './Contact'
import About from './About'
import Header from './Header'
import { BrowserRouter as Router,  Routes, Route } from 'react-router-dom'
import Footer from './Footer'
const App = () => {
  return (
    <div>

      <Router>
        <div>
          <Header />
        </div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          </Routes>
         </Router>
         <div className='new'>
          <p>© 2025 Foodie | Crafted with ❤️ by Sabi</p>
          <Footer />
         </div>
        
    </div>
  )
}

export default App