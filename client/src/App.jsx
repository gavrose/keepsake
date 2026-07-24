import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [projects, setProjects] = useState([])
  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data.projects))
  }, [])

  return(
    <div>
      <h1>Projects</h1>
        <ul>
          {projects.map(project => (
          <li key={project.proj_id}>{project.title}</li>
          ))}
        </ul>
    </div>
  )
}

export default App
