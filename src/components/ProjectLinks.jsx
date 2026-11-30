// Live demo / code / private-repo badge, driven by data.json
export default function ProjectLinks({ project: p, className = 'plinks' }) {
  if (!p.liveUrl && !p.repoUrl && !p.repoPrivate) return null
  return (
    <div className={className}>
      {p.liveUrl && (
        <a className="go" href={p.liveUrl} target="_blank" rel="noopener">Live demo ↗</a>
      )}
      {p.repoUrl && (
        <a className="go" href={p.repoUrl} target="_blank" rel="noopener">Code ↗</a>
      )}
      {!p.repoUrl && p.repoPrivate && <span className="badge">Private repo</span>}
    </div>
  )
}
