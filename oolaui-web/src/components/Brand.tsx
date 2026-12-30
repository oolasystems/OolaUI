import mark from '../assets/oola-mark.svg'

export function Brand({ studio = false }: { studio?: boolean }) {
  return (
    <a
      className="brand"
      href={studio ? '/studio/tokens' : '/'}
      aria-label="Oola UI home"
    >
      <img src={mark} alt="" />
      <span className="brand-copy">
        <strong>
          oola<span>ui</span>
        </strong>
        <small>{studio ? 'STUDIO · DESIGN SYSTEM' : 'BY OOLA SYSTEMS'}</small>
      </span>
    </a>
  )
}