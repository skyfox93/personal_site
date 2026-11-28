import { jobs } from '../data/jobs.js'

export default function ProfessionalWork() {
  return (
    <div id='professional' className='section' data-crumb='Professional Work'>
      <h2>Professional Work</h2>
      <div className='card-container'>
        {jobs.map((job) => (
          <div key={job.company} className='card full-width'>
            <div className='company-image' style={{ backgroundImage: `url('${job.imageURL}')`, backgroundSize:"contain"}}>
              <h2 className='company-title'>{job.company}</h2>
            </div>
            <div className='card-body'>
              <p className='card-subtitle small'>{job.dates}</p>
              <p className='card-body-text'>{job.description}</p>
              <div className='tech'>
                <span className='techstack'>Built with:</span>
                {job.tech.map((t) => <span key={t} className='tech-keyword'>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
