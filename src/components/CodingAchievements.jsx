import { useEffect, useRef, useState } from 'react';
import { activityScreenshots, codingBadges, codingMilestones } from '../achievements.js';
import './CodingAchievements.css';

function AchievementImage({ item, kind, onOpen }) {
  return (
    <button className={`achievement-image-card achievement-${kind} reveal`} type="button" onClick={() => onOpen({ ...item, kind })} aria-label={`Open ${item.title} preview`}>
      <span className="achievement-image-frame"><img src={item.image} alt="" loading="lazy" decoding="async" /></span>
      <span className="achievement-card-caption"><strong>{item.title}</strong><small>{item.detail}</small></span>
      <span className="achievement-card-arrow" aria-hidden="true">↗</span>
    </button>
  );
}

function AchievementPreview({ item, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  return (
    <dialog className="achievement-dialog" ref={ref} aria-labelledby="achievement-dialog-title" onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {item && <div className="achievement-dialog-content">
        <header><div><p className="eyebrow">LEETCODE · {item.kind === 'badge' ? 'BADGE' : 'ACTIVITY'}</p><h2 id="achievement-dialog-title">{item.title}</h2><p>{item.detail}</p></div>
          <button type="button" className="achievement-close" aria-label="Close preview" onClick={() => ref.current.close()}>×</button>
        </header>
        <img className={item.kind === 'badge' ? 'achievement-dialog-badge' : ''} src={item.image} alt={item.title} />
      </div>}
    </dialog>
  );
}

export default function CodingAchievements({ profileUrl }) {
  const [selected, setSelected] = useState(null);
  return (
    <section id="achievements" className="coding-achievements section-wrap section-pad">
      <div className="section-title section-title-wide reveal">
        <div><p className="eyebrow">06 / PROBLEM SOLVING</p><h2>Coding Achievements<br /><span>&amp; Badges</span></h2></div>
        <p className="heading-note">A record of consistent practice and problem solving on LeetCode.</p>
      </div>
      <div className="achievement-stats reveal" aria-label="Coding statistics">
        {codingMilestones.map((stat) => <article className="achievement-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span>{stat.detail && <small>{stat.detail}</small>}</article>)}
      </div>
      <div className="achievement-subheading reveal"><div><p className="eyebrow">BADGE COLLECTION</p><h3>LeetCode badges</h3></div><a className="button button-outline" href={profileUrl} target="_blank" rel="noreferrer">View LeetCode Profile <span aria-hidden="true">↗</span></a></div>
      <div className="achievement-badge-grid">{codingBadges.map((item) => <AchievementImage key={item.image} item={item} kind="badge" onOpen={setSelected} />)}</div>
      <div className="achievement-subheading reveal"><div><p className="eyebrow">PRACTICE SNAPSHOTS</p><h3>Daily activity</h3></div><p className="achievement-note">Statistics are manually maintained from the supplied milestones and screenshots.</p></div>
      <div className="achievement-activity-grid">{activityScreenshots.map((item) => <AchievementImage key={item.image} item={item} kind="activity" onOpen={setSelected} />)}</div>
      <AchievementPreview item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
