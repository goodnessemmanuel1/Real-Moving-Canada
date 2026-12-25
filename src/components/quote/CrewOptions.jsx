import Icon from '../common/Icon.jsx';
import { crewOptions } from '../../constants/cities.js';

const PREFIX = 'Preferred crew: ';

/** Crew choices for the chosen route. The pick is saved in the request's notes. */
export default function CrewOptions({ from, to, notes, onNotes }) {
  const lines = notes.split('\n');
  const rest = lines.filter((line) => !line.startsWith(PREFIX)).join('\n');
  const picked = lines.find((line) => line.startsWith(PREFIX))?.slice(PREFIX.length);
  const pick = (name) => onNotes(picked === name ? rest : [`${PREFIX}${name}`, rest].filter(Boolean).join('\n'));
  return (
    <section className="crews" aria-labelledby="crews-title">
      <h2 id="crews-title">Crew options for {from} to {to}</h2>
      <p>Pick the one that fits, or skip it. We confirm your crew and price in your free quote.</p>
      <ul>
        {crewOptions(from, to).map((c) => (
          <li key={c.name}>
            <button type="button" aria-pressed={picked === c.name} onClick={() => pick(c.name)}>
              <Icon name={picked === c.name ? 'check' : 'truck'} />
              <span><strong>{c.name}</strong><small>{c.best}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
