import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import ProgressBar from './components/ProgressBar'
import Home from './pages/Home'
import TimelinePage from './pages/TimelinePage'
import ScriptPage from './pages/ScriptPage'

export default function App() {
  return (
    <>
      <Nav />
      <ProgressBar />
      <main className="flex-1 px-4 pb-8 max-w-lg mx-auto w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/script" element={<ScriptPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
        </Routes>
      </main>
    </>
  )
}
