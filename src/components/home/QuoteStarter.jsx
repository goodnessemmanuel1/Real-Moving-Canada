import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import { CITY_SUGGESTIONS, parsePlace } from '../../constants/cities.js';
import { PROVINCES } from '../../constants/options.js';

const CODES = PROVINCES.map((p) => p.code);

/** "Moving from / moving to / Next" box in the hero. Starts the quote with the route filled in. */
export default function QuoteStarter() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ from: '', to: '' });
  const [error, setError] = useState('');
  const set = (key) => (e) => { setValues((v) => ({ ...v, [key]: e.target.value })); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    const from = parsePlace(values.from, CODES);
    const to = parsePlace(values.to, CODES);
    if (!from.city || !to.city) {
      setError('Enter where you’re moving from and to.');
      e.currentTarget.elements[from.city ? 'to' : 'from'].focus();
      return;
    }
    navigate(`/quote?${new URLSearchParams({ fc: from.city, fp: from.province, tc: to.city, tp: to.province })}`);
  };

  return (
    <form className="starter" onSubmit={submit} noValidate aria-label="Get a free quote">
      <p className="starter-title">Get your free moving quote</p>
      <div className="starter-row">
        <label><span>Moving from</span><input name="from" list="city-list" placeholder="City, Province" autoComplete="off" value={values.from} onChange={set('from')} /></label>
        <label><span>Moving to</span><input name="to" list="city-list" placeholder="City, Province" autoComplete="off" value={values.to} onChange={set('to')} /></label>
        <button type="submit" className="btn btn-red btn-lg cta-pop">Next <Icon name="arrow-right" /></button>
      </div>
      {error && <p className="starter-error" role="alert">{error}</p>}
      <datalist id="city-list">{CITY_SUGGESTIONS.map((c) => <option key={c} value={c} />)}</datalist>
    </form>
  );
}
