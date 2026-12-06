import { useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { copy, getLanguage, supportedLanguages } from './i18n'

function App() {
  const language = getLanguage()
  const text = copy[language]

  useEffect(() => {
    const segment = window.location.pathname.split('/').filter(Boolean)[0]
    if (!supportedLanguages.includes(segment)) {
      window.history.replaceState({}, '', `/${language}/${window.location.search}${window.location.hash}`)
    }

    document.documentElement.lang = language
    document.title = `${text.name} - ${text.role}`
  }, [language, text])

  return (
    <div className="site-shell">
      <Header language={language} text={text} />
      <main id="top">
        <Hero text={text} />
        <About text={text} />
        <Experience text={text} />
        <Projects text={text} />
        <Footer text={text} />
      </main>
    </div>
  )
}

export default App
