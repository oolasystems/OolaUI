import { Link } from 'react-router-dom';
import mark from '../../assets/oola-mark.svg';

type BrandProps = {
  studio?: boolean;
  className?: string;
};

/** Canonical Oola UI brand lockup shared by public and authenticated Studio screens. */
export function Brand({ studio = false, className = '' }: BrandProps) {
  return (
    <Link
      to={studio ? '/studio/projects' : '/'}
      className={`brand${studio ? ' brand-studio' : ''}${className ? ` ${className}` : ''}`}
      aria-label={studio ? 'Oola UI Studio home' : 'Oola UI home'}
    >
      <img src={mark} alt="" aria-hidden="true" />
      <span className="brand-copy">
        <strong>oola<span>ui</span></strong>
        <small>{studio ? 'STUDIO · DESIGN SYSTEM' : 'BY OOLA SYSTEMS'}</small>
      </span>
    </Link>
  );
}
