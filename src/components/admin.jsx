import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API, nice } from '../api';

const LOGIN = new URL('/admin/login', API).href;
const auth = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export default function AdminPanel() {
  const [token, setToken] = useState(() => sessionStorage.getItem('adminToken') || '');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const logout = useCallback((note = '') => {
    sessionStorage.removeItem('adminToken');
    setToken('');
    setPending([]);
    setMessage(note);
  }, []);

  const fail = useCallback((err, fallback) => {
    if (err.response?.status === 401) logout('Your session ended. Log in again.');
    else setMessage(fallback);
  }, [logout]);

  useEffect(() => {
    if (!token) return;
    setMessage('Loading pending events…');
    axios.get(`${API}/pending`, auth(token))
      .then(({ data }) => { setPending(data); setMessage(data.length ? '' : 'Nothing waiting for review.'); })
      .catch((err) => fail(err, 'Pending events couldn’t be loaded. Refresh to try again.'));
  }, [token, fail]);

  const login = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const { data } = await axios.post(LOGIN, { password });
      sessionStorage.setItem('adminToken', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Couldn’t reach the server. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const decide = async (id, action) => {
    try {
      await axios.put(`${API}/${id}/${action}`, null, auth(token));
      setPending((items) => items.filter((e) => e._id !== id));
      setMessage('');
    } catch (err) {
      fail(err, `Couldn’t ${action} that event. Try again.`);
    }
  };

  if (!token) {
    return (
      <main className="page narrow">
        <h1>Admin login</h1>
        <form className="panel" onSubmit={login}>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          <button className="btn" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
          <p role="status">{message}</p>
        </form>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="head">
        <h1>Pending events</h1>
        <button className="btn ghost" onClick={() => logout()}>Log out</button>
      </div>
      <p role="status" className="muted">{message}</p>
      <div className="cards">
        {pending.map((e) => (
          <article className="panel" key={e._id}>
            <h2>{e.Title}</h2>
            <p className="muted">{nice(e.Date)}, {e.Category}</p>
            <p>{e.Description}</p>
            <div className="actions">
              <button className="btn" onClick={() => decide(e._id, 'approve')}>Approve</button>
              <button className="btn ghost" onClick={() => decide(e._id, 'reject')}>Reject</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
