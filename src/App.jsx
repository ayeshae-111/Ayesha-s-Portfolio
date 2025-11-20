import './App.css'
import FooterComponent from './components/shared-components/Footer-component'
import NavbarComponent from './components/shared-components/Navbar-component'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Project from './pages/Projects'
import Skills from './pages/Skills'

function App() {

  return (
    <>
   <NavbarComponent/>
   <Home/>
   <About/>
   <Skills/>
   <Projects/>
  <Contact/>
  <FooterComponent/>
    </>
  )
}

export default App
