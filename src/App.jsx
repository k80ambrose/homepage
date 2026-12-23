import { useEffect, useState } from 'react'
import BlobCanvas from './components/BlobCanvas'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
// Temporarily hidden — restore this import and <Connect /> below to bring back the Let's Talk section
// import Connect from './components/Connect'
import CreativeCoding from './components/CreativeCoding'
import Photography from './components/Photography'
import CaseStudy from './components/CaseStudy'
import { caseStudies } from './caseStudies'

function getCaseStudyFromHash() {
  const match = window.location.hash.match(/^#case-study\/(.+)$/)
  return match ? caseStudies.find((c) => c.slug === match[1]) : undefined
}

function getPageFromHash() {
  if (getCaseStudyFromHash()) return 'caseStudy'
  // Temporarily hidden — restore this line to bring back the Creative Coding section
  // if (window.location.hash === '#creative-coding') return 'creativeCoding'
  if (window.location.hash === '#photography') return 'photography'
  if (window.location.hash === '#portraits') return 'portraits'
  if (window.location.hash === '#street-photography') return 'streetPhotography'
  if (window.location.hash === '#flora') return 'flora'
  if (window.location.hash === '#fauna') return 'fauna'
  if (window.location.hash === '#textures') return 'textures'
  return 'home'
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash)
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash())
      setHash(window.location.hash)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (page === 'caseStudy') window.scrollTo(0, 0)
  }, [page, hash])

  useEffect(() => {
    if (
      page !== 'photography' &&
      page !== 'portraits' &&
      page !== 'streetPhotography' &&
      page !== 'flora' &&
      page !== 'fauna' &&
      page !== 'textures'
    ) return

    window.requestAnimationFrame(() => {
      const id = window.location.hash.slice(1)
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ block: 'start' })
      }
    })
  }, [page])

  return (
    <>
      <BlobCanvas />
      <main>
        {page === 'caseStudy' ? (
          <CaseStudy study={getCaseStudyFromHash()} />
        ) : page === 'creativeCoding' ? (
          <CreativeCoding />
        ) : (
          <>
            <Hero />
            <Work />
            <About />
            {(page === 'photography' ||
              page === 'portraits' ||
              page === 'streetPhotography' ||
              page === 'flora' ||
              page === 'fauna' ||
              page === 'textures') && (
              <Photography
                showPortraits={page === 'portraits'}
                showStreetPhotography={page === 'streetPhotography'}
                showFlora={page === 'flora'}
                showFauna={page === 'fauna'}
                showTextures={page === 'textures'}
              />
            )}
            {/* <Connect /> */}
          </>
        )}
      </main>
    </>
  )
}
