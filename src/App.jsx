import { useState } from 'react'
import Breadcrumb from './components/Breadcrumb.jsx'
import Hero from './components/Hero.jsx'
import RecentPosts from './components/RecentPosts.jsx'
import ProfessionalWork from './components/ProfessionalWork.jsx'
import VideoPlayer from './components/VideoPlayer.jsx'
import Projects from './components/Projects.jsx'

export default function App() {
  // Vimeo URL of the project demo currently open in the player, if any
  const [videoUrl, setVideoUrl] = useState(null)

  return (
    <>
      <Breadcrumb />
      <Hero />
      <RecentPosts />
      <ProfessionalWork />
      <VideoPlayer url={videoUrl} onClose={() => setVideoUrl(null)} />
      <Projects onPlayVideo={setVideoUrl} />
    </>
  )
}
