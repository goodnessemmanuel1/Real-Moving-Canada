import { useState } from 'react';
import Button from '../common/Button.jsx';
import Notice from '../common/Notice.jsx';
import Panel from './Panel.jsx';
import { createUser } from '../../services/adminService.js';

const EMPTY = { firstName: '', lastName: '', email: '', password: '', role: 'staff' };

/** Admin-only form for adding a teammate's sign-in. */
export default function NewStaffForm({ onCreated, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (key) => (e) => { setValues((v) => ({ ...v, [key]: e.target.value })); setError(''); };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await createUser(values);
      onCreated(values.email.trim().toLowerCase());
    } catch (err) {
      setError(Object.values(err.fields || {})[0] || err.message);
      setBusy(false);
    }
  };

  const field = (key, label, props) => (
    <label><span>{label}</span><input className="input" required value={values[key]} onChange={set(key)} {...props} /></label>
  );

  return (
    <Panel title="Add a team member">
      <form className="staff-form" onSubmit={submit}>
        {field('firstName', 'First name', { autoComplete: 'off' })}
        {field('lastName', 'Last name', { autoComplete: 'off' })}
        {field('email', 'Email', { type: 'email', placeholder: 'name@realmovingcanada.ca', autoComplete: 'off' })}
        {field('password', 'First password (8+ characters)', { type: 'password', minLength: 8, autoComplete: 'new-password' })}
        <label><span>Role</span>
          <select className="input" value={values.role} onChange={set('role')}>
            <option value="staff">Staff: requests, mail, reviews</option>
            <option value="admin">Admin: everything, including users</option>
          </select>
        </label>
        {error && <Notice tone="error">{error}</Notice>}
        <div className="actions">
          <Button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</Button>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </Panel>
  );
}
