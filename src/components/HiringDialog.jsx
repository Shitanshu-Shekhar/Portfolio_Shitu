import { useEffect, useRef, useState } from 'react';
import { sendPortfolioEmail } from '../email.js';
import './HiringDialog.css';

const opportunityTypes = [
  'Full-Time Job',
  'Software Developer Internship',
  'Frontend Developer Role',
  'Java Developer',
  'MERN Stack Developer Role',
  'Freelance Project',
  'Other',
];

export default function HiringDialog({ onClose }) {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const pending = useRef(false);
  const timers = useRef([]);
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);
  const [status, setStatus] = useState({ kind: 'idle', text: '' });

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    nameRef.current?.focus();
    return () => {
      timers.current.forEach(window.clearTimeout);
      if (dialog.open) dialog.close();
    };
  }, []);

  function closeDialog() {
    if (pending.current || closing) return;
    setClosing(true);
    timers.current.push(window.setTimeout(onClose, 180));
  }

  function handleBackdrop(event) {
    if (event.target !== dialogRef.current) return;
    const rect = dialogRef.current.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) closeDialog();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending.current || closing || !form.reportValidity()) return;
    const fields = Object.fromEntries(new FormData(form).entries());
    const name = fields.name.trim();
    const email = fields.email.trim();
    const message = fields.message.trim();
    if (!name || !email || !message) {
      setStatus({ kind: 'error', text: 'Please complete all required fields.' });
      return;
    }
    pending.current = true;
    setSending(true);
    setStatus({ kind: 'idle', text: '' });
    try {
      await sendPortfolioEmail(import.meta.env.VITE_EMAILJS_HIRING_TEMPLATE_ID, {
        name,
        email,
        company: fields.company.trim() || 'Not provided',
        opportunity_type: fields.opportunity_type,
        message,
        submitted_at: new Date().toLocaleString(),
      });
      form.reset();
      setStatus({ kind: 'success', text: 'Thank you! Your hiring inquiry has been sent successfully.' });
      timers.current.push(window.setTimeout(() => {
        pending.current = false;
        setClosing(true);
        timers.current.push(window.setTimeout(onClose, 180));
      }, 1600));
    } catch {
      pending.current = false;
      setStatus({ kind: 'error', text: 'Your inquiry could not be sent. Please try again or email me directly.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog ref={dialogRef} className={`hiring-dialog${closing ? ' is-closing' : ''}`}
      aria-labelledby="hiring-title" aria-describedby="hiring-description"
      onClick={handleBackdrop} onCancel={(event) => { event.preventDefault(); closeDialog(); }}>
      <div className="hiring-dialog-content">
        <button className="hiring-close" type="button" aria-label="Close hiring inquiry" onClick={closeDialog} disabled={sending}>×</button>
        <p className="eyebrow">LET’S WORK TOGETHER</p>
        <h2 id="hiring-title">Hiring inquiry<span>.</span></h2>
        <p id="hiring-description">Share a little about the opportunity and I’ll get back to you.</p>
        <form className="hiring-form" onSubmit={handleSubmit}>
          <div className="hiring-fields">
            <label>Recruiter’s full name<input ref={nameRef} name="name" autoComplete="name" required maxLength={80} /></label>
            <label><span>Company / Organization <small>(optional)</small></span><input name="company" autoComplete="organization" maxLength={120} /></label>
            <label>Recruiter’s email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Opportunity type<select name="opportunity_type" required defaultValue="">
              <option value="" disabled>Select an opportunity</option>
              {opportunityTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select></label>
            <label className="hiring-message">Message / Opportunity details<textarea name="message" rows={4} required maxLength={3000} /></label>
          </div>
          <p className={`form-status ${status.kind}`} role="status" aria-live="polite">{status.text}</p>
          <div className="hiring-actions">
            <button className="button button-primary" type="submit" disabled={sending || status.kind === 'success' || closing}>{sending ? 'Sending...' : 'Send Hiring Inquiry'} <span aria-hidden="true">↗</span></button>
            <button className="button button-outline" type="button" onClick={closeDialog} disabled={sending}>Cancel</button>
          </div>
          <p className="hiring-direct"><a href="mailto:shekharshitanshu8@gmail.com">Email me directly</a></p>
        </form>
      </div>
    </dialog>
  );
}
