import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Organization from './pages/Organization'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/struktur-organisasi" element={<Organization />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
