import { ArrowRight, CalendarDays, Clock3, Timer, Type, Users, WandSparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const iconMap = {
  Timer,
  Clock3,
  Type,
  CalendarDays,
  WandSparkles,
  Users,
}

export default function ToolCard({ tool }) {
  const Icon = iconMap[tool.icon] ?? WandSparkles

  return (
    <Link className="tool-card-link" to={tool.path}>
      <article className="tool-card">
        <div className={`tool-icon ${tool.color}`}><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></div>
        <div className="tool-card-copy">
          <h3>{tool.name}</h3>
          <p>{tool.description}</p>
          <span className="tool-category">{tool.category}</span>
        </div>
        <span className="tool-open-action">Open Tool <ArrowRight size={14} aria-hidden="true" /></span>
      </article>
    </Link>
  )
}
