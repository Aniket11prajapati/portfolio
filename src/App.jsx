import { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import FeaturedProjects from './components/FeaturedProjects'
import Game from './components/Game'
import Contact from './components/Contact'
import AllProjects from './pages/AllProjects'
import './App.css'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <Hero />
          <About />
          <Skills />
          <FeaturedProjects />
          <Game />
          <Contact />
        </Suspense>
      </main>
      <footer className="footer">
        <p>&copy; 2024 Aniket Prajapati. Built with React & Three.js</p>
      </footer>
    </>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
      </Routes>
    </Router>
  )
}

export default App
