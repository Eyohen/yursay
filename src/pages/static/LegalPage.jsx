/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom';
import PageShell from './PageShell';
import { LEGAL } from './legalData';

// Renders one of the legal documents (terms | privacy | guidelines).
const LegalPage = ({ doc }) => {
  const navigate = useNavigate();
  const d = LEGAL[doc];
  return (
    <PageShell>
      <div className="wrap pg-top">
        <div className="legal">
          <aside className="legal-nav">
            {Object.keys(LEGAL).map((k) => (
              <button key={k} type="button" className={k === doc ? 'on' : ''} onClick={() => navigate(`/${k}`)}>{LEGAL[k].title}</button>
            ))}
          </aside>
          <article className="legal-main">
            <h1 className="d2">{d.title}</h1>
            <p className="lede">{d.intro}</p>
            {d.s.map(([h, t]) => <section key={h}><h2 className="d4">{h}</h2><p>{t}</p></section>)}
          </article>
        </div>
      </div>
    </PageShell>
  );
};

export default LegalPage;
