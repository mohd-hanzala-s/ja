import { Link } from 'react-router-dom';
import { PAGES } from '../../data/navigation';

const LEARN_LINKS = ['/journey', '/architecture', '/frameworks', '/tools', '/glossary'];
const EXPLORE_LINKS = ['/simulation', '/consulting', '/assessments', '/dashboard', '/search'];

function footerCol(title: string, routes: string[]) {
  const pages = routes
    .map((r) => PAGES.find((p) => p.route === r))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  return { title, pages };
}

export function Footer() {
  const learn = footerCol('Learn', LEARN_LINKS);
  const explore = footerCol('Explore', EXPLORE_LINKS);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div>
            <Link to="/" className="brand" aria-label="People Architecture Academy home">
              <span className="brand__mark">P</span>
              <span className="brand__name">
                People Architecture <span>Academy</span>
              </span>
            </Link>
            <p className="site-footer__brand">
              A premium interactive academy for designing, implementing, and governing an
              organization&apos;s People Architecture — from business strategy to continuous
              improvement.
            </p>
          </div>

          <div className="footer-col">
            <div className="footer-col__title">{learn.title}</div>
            {learn.pages.map((p) => (
              <Link key={p.route} to={p.route}>
                {p.shortTitle}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <div className="footer-col__title">{explore.title}</div>
            {explore.pages.map((p) => (
              <Link key={p.route} to={p.route}>
                {p.shortTitle}
              </Link>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>People Architecture Academy</span>
          <span>Job Architecture is the central spine.</span>
        </div>
      </div>
    </footer>
  );
}
