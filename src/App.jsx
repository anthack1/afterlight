import { useState } from 'react'
import Hero from './components/Hero'
import EventsList from './components/EventsList'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PastEvents from './components/PastEvents'
import Contact from './components/Contact'
import Preloader from './components/Preloader'

import FAQ from './components/FAQ'
import Glossary from './components/Glossary'
import CursorTrail from './components/CursorTrail'
import DressCode from './components/DressCode'
import './App.css'

function App() {
  const [loading, setLoading] = useState(() => {
    return !localStorage.getItem('afterlight_preloader_seen');
  });

  const handleComplete = () => {
    localStorage.setItem('afterlight_preloader_seen', 'true');
    setLoading(false);
  };

  if (loading) {
    return <Preloader onComplete={handleComplete} />;
  }

  return (
    <main>
      <CursorTrail />
      <Navbar />
      <Hero />
      <Glossary />
      <DressCode />

      <EventsList />
      <FAQ />
      <PastEvents />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
