import './App.css'
import resume from '../src/assets/resume.json'
import Header from './components/Header/Header'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Chatbot from './components/Chatbot/Chatbot'

function App() {

  console.log(resume.basics)

  return (
    <>
      <Header basics={resume.basics} />
      <Skills skills={resume.skills} />
      <Projects projects={resume.projects} />
      <Chatbot />
    </>
  )
}

export default App
