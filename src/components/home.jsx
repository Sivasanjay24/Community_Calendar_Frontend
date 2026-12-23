import { Link } from 'react-router-dom';
import CalendarPage from './calender2';

export default function Home() {
  return (
    <main className="page">
      <div className="head">
        <div>
          <h1>What’s on nearby</h1>
          <p className="muted">Meetings, music, matches, festivals and markets.</p>
        </div>
        <Link className="btn gold" to="/eventsub">Submit an event</Link>
      </div>
      <CalendarPage />
    </main>
  );
}
