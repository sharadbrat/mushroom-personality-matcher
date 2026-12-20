import { useEffect } from 'react';
import { CERT_TEXT } from '../i18n';
import type { Adoption } from '../adoption';
import { mushrooms } from '../data/mushrooms';
import '../styles/certificate.css';

interface Props {
  adoption: Adoption;
}

// A small, stable "certificate number" made from the link data. Pure decoration.
function certNumber(a: Adoption): string {
  let h = 7;
  for (const ch of `${a.mushroomId}|${a.name}|${a.date}`) h = (h * 31 + ch.codePointAt(0)!) % 900000;
  return String(h + 100000);
}

export default function AdoptionCertificate({ adoption }: Props) {
  const c = CERT_TEXT[adoption.lang];
  const mushroom = mushrooms.find((m) => m.id === adoption.mushroomId);
  // The browser names a saved PDF after the page title.
  useEffect(() => {
    const old = document.title;
    document.title = `${c.title} - ${adoption.name}`;
    return () => {
      document.title = old;
    };
  }, [c.title, adoption.name]);

  const goHome = () => {
    window.location.hash = '';
    window.location.reload();
  };
  const date = adoption.date
    ? new Date(`${adoption.date}T12:00:00`).toLocaleDateString(
        adoption.lang === 'ru' ? 'ru-RU' : adoption.lang === 'nl' ? 'nl-NL' : 'en-GB',
        { day: 'numeric', month: 'long', year: 'numeric' }
      )
    : '';
  const mushroomName = mushroom?.name ?? '?';

  return (
    <div className="cert-page">
      <div className="cert-paper">
        <div className="cert-eyebrow">{c.eyebrow}</div>
        <h1 className="cert-title">{c.title}</h1>
        <div className="cert-line">{c.certify}</div>
        <div className="cert-adopter">{adoption.name}</div>
        <div className="cert-line">{c.hasAdopted}</div>
        {mushroom && (
          <div className="cert-photo-wrap">
            <img className="cert-photo" src={mushroom.image} alt={mushroomName} />
          </div>
        )}
        <div className="cert-mushroom">{mushroomName}</div>
        {mushroom?.description && <div className="cert-catchphrase">“{mushroom.description}”</div>}
        <div className="cert-terms-title">{c.termsTitle}</div>
        <ul className="cert-terms">
          {c.terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
        {adoption.note && (
          <div className="cert-note">
            <div className="cert-note-label">{c.noteLabel}</div>
            <div className="cert-note-text">{adoption.note}</div>
          </div>
        )}
        <div className="cert-thanks">{c.thanks(adoption.name, mushroomName)}</div>
        <div className="cert-footer">
          <div className="cert-seal" aria-hidden="true">
            <span>100%</span>
            <span>{c.sealWord}</span>
          </div>
          <div className="cert-meta">
            {date && <div>{c.adoptedOn(date)}</div>}
            <div>{c.number(certNumber(adoption))}</div>
            <div className="cert-signature">{c.signature}</div>
            <div className="cert-legal">{c.legal}</div>
          </div>
        </div>
        <div className="cert-buttons">
          <button className="cert-pdf" onClick={() => window.print()}>{c.savePdf}</button>
          <button className="cert-more" onClick={goHome}>{c.more}</button>
        </div>
      </div>
    </div>
  );
}
