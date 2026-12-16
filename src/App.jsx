import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import PracticeAreas from './pages/PracticeAreas'
import PracticeDetail from './pages/PracticeDetail'
import OurTeam from './pages/OurTeam'
import OurApproach from './pages/OurApproach'
import Insights from './pages/Insights'
import Contact from './pages/Contact'
import LegalPage from './pages/LegalPage'
import NotFound from './pages/NotFound'

export default function App() {
  return <><ScrollToTop/><Navbar/><main><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/practice-areas" element={<PracticeAreas/>}/>
    <Route path="/practice-areas/:slug" element={<PracticeDetail/>}/>
    <Route path="/our-team" element={<OurTeam/>}/>
    <Route path="/our-approach" element={<OurApproach/>}/>
    <Route path="/insights" element={<Insights/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/disclaimer" element={<LegalPage type="disclaimer"/>}/>
    <Route path="/privacy-policy" element={<LegalPage type="privacy"/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></>
}