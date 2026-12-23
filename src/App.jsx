import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Navbar from './components/navbar';
import EventSub from './components/eventsubmission';
import Admin from './components/admin';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventsub" element={<EventSub />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
