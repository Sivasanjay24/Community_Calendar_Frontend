import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="nav">
      <Link className="brand" to="/">Community Calendar</Link>
      <nav>
        <NavLink to="/">Calendar</NavLink>
        <NavLink to="/eventsub">Submit event</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </nav>
    </header>
  );
}
