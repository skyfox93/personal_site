
let projects = [
    //Title, description, url, VideoURL
    {
      description: 'Search Star Trek scripts three ways: keywords, RAG, and an AI agent',
      title: 'Trek Script Search',
      url: './trek-search/',
      imageURL: './images/trek-search.svg',
      code: 'https://github.com/skyfox93/quote-search',
      tech: ['Ruby on Rails', 'Postgres', 'OpenAI']
    },

    {
      description: "Share and edit your friend's photos",
      title: 'Spinoff',
      url: 'https://skyfox93.github.io/newimagedit',
      videoURL: "https://player.vimeo.com/video/331844687?byline=0&portrait=0",
      imageURL: './images/spinoff.png',
      code: "https://github.com/skyfox93/spinoff-front",
      tech: ['Ruby on Rails', 'React', 'Javascript']
    },
  
    {
      title: 'Plunk!',
      description: 'Jam with other people in real-time',
      url: 'https://skyfox93-plunk.glitch.me/',
      videoURL: "https://player.vimeo.com/video/332441007?portrait=0",
      imageURL: './images/plunk.png',
      code: "https://github.com/skyfox93/plunk",
      tech: ['NodeJS', "Socket.io", 'Javascript']
    }
  ]

  class Project {

    constructor(data) {
        this.data = data
    }

    // Muted, looping, chrome-less version of the Vimeo embed for the card thumbnail
    getPreviewURL() {
        if (!this.data.videoURL || !this.data.videoURL.includes('player.vimeo.com')) return null
        const url = new URL(this.data.videoURL)
        url.searchParams.set('background', '1')
        url.searchParams.set('autoplay', '1')
        url.searchParams.set('muted', '1')
        url.searchParams.set('loop', '1')
        url.searchParams.set('dnt', '1')
        return url.toString()
    }

    getPreviewHtml() {
        const previewURL = this.getPreviewURL()
        if (!previewURL) {
            return `<div class='card-image' style='background-image:url(${this.data.imageURL})'></div>`
        }
        return (
            `<div class='card-image card-preview' style='background-image:url(${this.data.imageURL})' data-preview-url="${previewURL}">
            </div>`
        )
    }

    getHtml() {
        return (
            `
            <div class='project-card'>
                <div class='card-title'>
                  ${this.data.title}
                </div>
                ${this.getPreviewHtml()}
                <div class='card-description'>
                  ${this.data.description}
                </div>
                <div class='built-with'> Built with: ${this.data.tech.map(
                  (t) => (`<span class="tech-keyword">${t}</span>`)
                  ).join('')}
                </div>
                <div class='card-menu'>
                  ${  this.data.videoURL ?
                    `<div data-url="${this.data.videoURL}" class='menu-link video'> <img src='./images/movie-icon2.svg' class='icon'> </div>`
                  : ''
                  }
                ${this.data.url ?
                `<a href="${this.data.url}" class='menu-link'> <img src='./images/open-demo.svg' class='icon'> </a>`
                : ''}
                ${this.data.code ?
                `<a href='${this.data.code}' class='menu-link'> <img src='./images/github-mark-white.png' class='icon'> </a>` :
                ''}
                </div>
            </div>
        `
    )   
    }
  }

  let initalizedProjects = projects.map(data => new Project(data))
  
  let renderProjects = (projects, projectsContainer) => {
      let newContent = (initalizedProjects).reduce((acc,project) =>(acc + project.getHtml()), '')
      projectsContainer.innerHTML = newContent
  }
  
  const projectsContainer = document.querySelector('#projects-container')
  renderProjects(initalizedProjects,projectsContainer)

  // Load autoplay previews only when a card scrolls into view, and pause them
  // (by unloading the iframe) when it leaves. Users who prefer reduced motion
  // keep the static screenshot.
  const loadPreviews = () => {
    const previews = projectsContainer.querySelectorAll('.card-preview')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const iframe = target.querySelector('iframe')
        if (isIntersecting && !iframe) {
          const frame = document.createElement('iframe')
          frame.src = target.dataset.previewUrl
          frame.title = 'Project video preview'
          frame.allow = 'autoplay; fullscreen'
          frame.tabIndex = -1
          frame.setAttribute('aria-hidden', 'true')
          frame.addEventListener('load', () => frame.classList.add('loaded'))
          target.appendChild(frame)
        } else if (!isIntersecting && iframe) {
          iframe.remove()
        }
      })
    }, { rootMargin: '200px 0px' })

    previews.forEach((el) => observer.observe(el))
  }
  loadPreviews()
  
  
  