import { useEffect, useRef } from 'react'
import { projects } from '../data/projects.js'
import particlesConfig from '../data/particles.json'
import ProjectCard from './ProjectCard.jsx'

const PARTICLES_ID = 'projects-particles'

// Floating-particles background, drawn by the particles.js global loaded in
// index.html. Its canvas positions itself against the #projects section.
function useParticles(ref) {
  useEffect(() => {
    if (!window.particlesJS || !ref.current) return
    window.particlesJS(PARTICLES_ID, particlesConfig)
    return () => {
      const instance = window.pJSDom?.find((p) => p.pJS.canvas.el.parentNode === ref.current)
      instance?.pJS.fn.vendors.destroypJS()
      // destroypJS nulls the global registry, which breaks the next particlesJS call
      window.pJSDom = []
    }
  }, [ref])
}

export default function Projects({ onPlayVideo }) {
  const particlesRef = useRef(null)
  useParticles(particlesRef)

  return (
    <div id='projects' className='section' data-crumb='Personal Projects'>
      <div id={PARTICLES_ID} ref={particlesRef} />
      <h2>Fun Projects</h2>
      <div id='projects-container'>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} onPlayVideo={onPlayVideo} />
        ))}
      </div>
    </div>
  )
}
