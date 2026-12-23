export const API = 'https://community-calendar-backend.onrender.com/details';
export const CATEGORIES = { Meeting: '#2f5fb3', Music: '#8a3f9e', Sports: '#1f7a4d', Festival: '#c2410c', Market: '#8a6500' };
// Dates are stored as calendar days, so read the day part to avoid timezone shifts.
export const day = (d) => String(d).slice(0, 10);
export const nice = (d) => new Date(day(d) + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
