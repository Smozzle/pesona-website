import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import LatestNews from './components/LatestNews.jsx'
import About from './components/About.jsx'
import Leadership from './components/Leadership.jsx'
import Branches from './components/Branches.jsx'
import Events from './components/Events.jsx'
import News from './components/News.jsx'
import Membership from './components/Membership.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import RsvpModal from './components/RsvpModal.jsx'
import AdminModal from './components/AdminModal.jsx'

export default function App() {
  const [rsvpEvent, setRsvpEvent] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)

  return (
    <>
      <TopBar />
      <Navbar />
      <main id="home">
        <Hero />
        <LatestNews />
        <About />
        <Leadership />
        <Branches />
        <Events onRsvp={setRsvpEvent} />
        <News />
        <Membership />
        <Contact />
      </main>
      <Footer onAdminClick={() => setAdminOpen(true)} />

      {rsvpEvent && <RsvpModal eventName={rsvpEvent} onClose={() => setRsvpEvent(null)} />}
      {adminOpen && <AdminModal onClose={() => setAdminOpen(false)} />}
    </>
  )
}
