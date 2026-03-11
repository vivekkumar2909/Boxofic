
import Home from './components/home.jsx'
import Admin from './components/admin.jsx'
import './App.css'

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'



function App() {

  return (
    <BrowserRouter>
      {/* <nav>
        <Link to="/">Home</Link> |{' '}
        <Link to="/admin">About</Link>
      </nav> */}
      <Routes>
        <Route path="/" element={< Home />} />
        <Route path="/admin" element={< Admin />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App
