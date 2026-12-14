import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_COPY =
  'Good software looks clean in a demo. Great software holds up when reality gets messy—spotty hill-station networks, two agents clicking in the same millisecond, or reps decoding bonus slabs on a phone.';

const MANIFESTO_WORDS = MANIFESTO_COPY.split(' ');

const VERIFIED_STATS = [
  { figure: '05', label: 'Shipped Full-Stack & Systems Builds' },
  { figure: '2× 1st', label: 'National Hackathon Winner (Zyfer & HackAthena)' },
  { figure: '8.94', label: "B.Tech CSE CGPA · CUSAT Kochi ('27)" },
];

export default function ManifestoBand() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifesto-word',
        { color: 'rgba(255, 255, 255, 0.2)' },
        {
          color: '#FFFFFF',
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-quote',
            start: 'top 80%',
            end: 'center 42%',
            scrub: 0.45,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      data-nav-theme="dark"
      className="manifesto-band"
    >
      <div className="container">
        <div className="manifesto-inner">
          <div className="font-mono manifesto-eyebrow">DESIGN STANDARD</div>

          <p className="manifesto-quote">
            {MANIFESTO_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="manifesto-word">
                {word}{' '}
              </span>
            ))}
          </p>

          <div className="manifesto-stats-grid">
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label} className="manifesto-stat">
                <div className="manifesto-stat-figure tabular-nums">{stat.figure}</div>
                <div className="manifesto-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
