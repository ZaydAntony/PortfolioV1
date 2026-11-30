const D = 'M1000 0C920 90 820 60 740 150S580 250 500 350S340 460 260 550S80 610 0 700'

// The diagonal split behind every page header
export default function Cut() {
  return (
    <svg className="cut" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
      <path className="fa" d={D + 'V0Z'} />
      <path className="pulseline" d={D} />
      <path className="line" d={D} />
      <path className="spark" d={D} />
    </svg>
  )
}
