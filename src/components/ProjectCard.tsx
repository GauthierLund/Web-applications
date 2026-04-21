interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  onClick?: () => void
}

export function ProjectCard({ title, description, tags, onClick }: ProjectCardProps) {
  return (
    <article className="project-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tags.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>
      {onClick && <a className="project-link">View Project →</a>}
    </article>
  )
}
