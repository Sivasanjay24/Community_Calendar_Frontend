import { useState } from 'react';
import axios from 'axios';
import { API, CATEGORIES } from '../api';

const EMPTY = { Title: '', Date: '', Description: '', Category: 'Meeting' };

export default function EventForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState('');
  const bind = (name) => ({ name, value: form[name], required: true, onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const { data } = await axios.post(API, form);
      if (!data.isStored) throw new Error('Not stored');
      setForm(EMPTY);
      setState('sent');
    } catch {
      setState('failed');
    }
  };

  return (
    <main className="page narrow">
      <h1>Submit an event</h1>
      <p className="muted">It appears on the calendar once an admin approves it.</p>
      <form className="panel" onSubmit={submit}>
        <label>Title<input {...bind('Title')} /></label>
        <label>Date<input type="date" {...bind('Date')} /></label>
        <label>Category<select {...bind('Category')}>{Object.keys(CATEGORIES).map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Description<textarea {...bind('Description')} /></label>
        <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Submitting…' : 'Submit event'}</button>
        <p role="status">
          {state === 'sent' && 'Event submitted for approval.'}
          {state === 'failed' && 'The event wasn’t saved. Check your connection and try again.'}
        </p>
      </form>
    </main>
  );
}
