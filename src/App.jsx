import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import LatestNews from './components/LatestNews.jsx'
import About from './components/About.jsx'
import Leadership from './components/Leadership.jsx'
import Exco from './components/Exco.jsx'
import Branches from './components/Branches.jsx'
import Events from './components/Events.jsx'
import News from './components/News.jsx'
import Membership from './components/Membership.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import RsvpModal from './components/RsvpModal.jsx'
import AdminModal from './components/AdminModal.jsx'
import useCurrentPage from './hooks/useCurrentPage.js'

export default function App() {
  const [rsvpEvent, setRsvpEvent] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const page = useCurrentPage()

  // Only the page picked in the navbar is shown; the navbar and footer stay on every page.
  const pages = {
    home: (
      <>
        <Hero />
        <LatestNews />
      </>
    ),
    about: <About />,
    leadership: <Leadership />,
    exco: <Exco />,
    branches: <Branches />,
    events: <Events onRsvp={setRsvpEvent} />,
    news: <News />,
    membership: <Membership />,
    contact: <Contact />,
  }

  return (
    <>
      <Navbar currentPage={page} />
      <main key={page} className="page">{pages[page]}</main>
      <Footer onAdminClick={() => setAdminOpen(true)} />

      {rsvpEvent && <RsvpModal eventName={rsvpEvent} onClose={() => setRsvpEvent(null)} />}
      {adminOpen && <AdminModal onClose={() => setAdminOpen(false)} />}
    </>
  )
}
