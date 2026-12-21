import { useEffect, useState } from 'react'
import { navLinks } from '../data/content.js'

// Pages come from the navbar links (#home, #about, ...). Anything else falls back to home.
const pageIds = navLinks.map((link) => link.href.slice(1))

function readPage() {
  const id = window.location.hash.slice(1)
  return pageIds.includes(id) ? id : 'home'
}

export default function useCurrentPage() {
  const [page, setPage] = useState(readPage)

  useEffect(() => {
    const onHashChange = () => setPage(readPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Each page opens from the top instead of jumping to the section's anchor.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  return page
}
