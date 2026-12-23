import { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import axios from 'axios';
import { API, CATEGORIES, day, nice } from '../api';

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    axios.get(API)
      .then(({ data }) => {
        setEvents(data.map((e) => ({
          id: e._id, title: e.Title, start: day(e.Date), description: e.Description,
          category: e.Category, color: CATEGORIES[e.Category] || '#17503f',
        })));
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  useEffect(() => { if (selected) dialog.current.showModal(); }, [selected]);

  const shown = events.filter((e) =>
    (!category || e.category === category) &&
    `${e.title} ${e.description}`.toLowerCase().includes(query.toLowerCase()));
  const today = new Date().toLocaleDateString('en-CA');
  const upcoming = shown.filter((e) => e.start >= today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 5);

  return (
    <>
      <div className="filters">
        <input type="search" aria-label="Search events" placeholder="Search events" value={query} onChange={(e) => setQuery(e.target.value)} />
        {['', ...Object.keys(CATEGORIES)].map((c) => (
          <button key={c} className="chip" style={{ '--c': CATEGORIES[c] }} aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c || 'All'}
          </button>
        ))}
      </div>
      <p role="status" className="muted">
        {status === 'loading' && 'Loading events. The server can take a minute to wake up.'}
        {status === 'error' && 'Events couldn’t be loaded. Refresh the page to try again.'}
      </p>
      <div className="layout">
        <div className="panel">
          <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" height="auto" dayMaxEvents={3}
            events={shown} eventDisplay="block" eventClick={({ event }) => setSelected(events.find((e) => e.id === event.id))} />
        </div>
        <aside className="panel">
          <h2>Coming up</h2>
          {status === 'ready' && !upcoming.length && <p className="muted">No upcoming events match.</p>}
          <ul className="list">
            {upcoming.map((e) => (
              <li key={e.id}>
                <button style={{ '--c': e.color }} onClick={() => setSelected(e)}>
                  <strong>{e.title}</strong><br /><span className="muted">{nice(e.start)}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)}>
        {selected && (
          <>
            <h2>{selected.title}</h2>
            <p className="muted">{nice(selected.start)}, {selected.category}</p>
            <p>{selected.description}</p>
            <div className="actions"><button className="btn" onClick={() => dialog.current.close()}>Close</button></div>
          </>
        )}
      </dialog>
    </>
  );
}
