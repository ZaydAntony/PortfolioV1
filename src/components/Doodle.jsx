export default function Doodle({ id, className = '', style }) {
  return (
    <svg className={`doodle ${className}`.trim()} style={style} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  )
}
