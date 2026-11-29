import { CardImage } from './CardImage'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ProjectCard({ project }) {
  const { title, description, url, videoURL, imageURL, code, tech } = project
  return (
    <div className='project-card'>
      <div className='card-title'>{title}</div>
      <CardImage imageURL={imageURL} videoURL={videoURL} />
      <div className='card-description'>{description}</div>
      <div className='card-menu'>
        {url && (
          <a href={url} className='menu-link' aria-label={`Open ${title}`}>
            <img src='/images/open-demo.svg' className='icon' alt='' /> Live
          </a>
        )}
        {code && (
          <a href={code} className='menu-link' aria-label={`${title} source on GitHub`}>
            <img src='/images/github-mark-white.png' className='icon' alt='' /> Code
          </a>
        )}
      </div>
      <div className='built-with'>
        Built with: {tech.map((t) => <span key={t} className='tech-keyword'>{t}</span>)}
      </div>
    </div>
  )
}
