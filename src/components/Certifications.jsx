import { useEffect, useRef, useState } from 'react';
import './Certifications.css';

function CertificateCard({ certificate, onOpen }) {
  return (
    <article className="certificate-card reveal">
      <button className="certificate-image-button" type="button" onClick={() => onOpen(certificate)} aria-label={`View ${certificate.title} certificate`}>
        <img src={certificate.image} alt="" loading="lazy" decoding="async" />
      </button>
      <div className="certificate-card-copy">
        <p className="certificate-issuer">{certificate.issuer}</p>
        <h3>{certificate.title}</h3>
        <p className="certificate-date">{certificate.date}</p>
        <button className="button button-outline certificate-view" type="button" onClick={() => onOpen(certificate)}>View Certificate <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  );
}

function CertificateDialog({ certificate, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (certificate && !dialog.open) dialog.showModal();
    if (!certificate && dialog.open) dialog.close();
  }, [certificate]);

  return (
    <dialog className="certificate-dialog" ref={dialogRef} aria-labelledby="certificate-dialog-title" onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {certificate && <div className="certificate-dialog-content">
        <header><div><p className="certificate-issuer">{certificate.issuer}</p><h2 id="certificate-dialog-title">{certificate.title}</h2><p className="certificate-date">{certificate.date}</p></div>
          <button className="certificate-close" type="button" aria-label="Close certificate" onClick={() => dialogRef.current.close()}>×</button>
        </header>
        <img src={certificate.image} alt={`${certificate.title} certificate issued by ${certificate.issuer}`} />
      </div>}
    </dialog>
  );
}

export default function Certifications({ items, additional = [] }) {
  const [selected, setSelected] = useState(null);
  return (
    <section id="certifications" className="certifications section-wrap section-pad">
      <div className="section-title section-title-wide reveal">
        <div><p className="eyebrow">05 / PROFESSIONAL DEVELOPMENT</p><h2>Certifications &amp;<br /><span>Achievements</span></h2></div>
        <p className="heading-note">Continuous learning and professional development through industry-recognized certifications.</p>
      </div>
      <div className="certificate-grid">{items.map((certificate) => <CertificateCard key={certificate.image} certificate={certificate} onOpen={setSelected} />)}</div>
      {additional.length > 0 && <div className="additional-certifications reveal"><p className="eyebrow">ADDITIONAL CREDENTIALS</p>{additional.map((item) => <p key={item.title}><strong>{item.title}</strong> <span>· {item.issuer}</span></p>)}</div>}
      <CertificateDialog certificate={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
