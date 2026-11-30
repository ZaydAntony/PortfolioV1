import Card from './Card.jsx'
import projects from '../data.json'

// featured: true = main projects, false = add-ons, undefined = all.
// exclude: slug to leave out (used on the single-project page).
export default function Cards({ featured, limit, exclude }) {
  let list = projects
  if (featured !== undefined) list = list.filter((p) => !!p.featured === featured)
  if (exclude) list = list.filter((p) => p.slug !== exclude)
  if (limit) list = list.slice(0, limit)
  return (
    <div className="cards">
      {list.map((p) => <Card key={p.slug} project={p} index={projects.indexOf(p)} />)}
    </div>
  )
}
