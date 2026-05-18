import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Destination from './pages/Destination';
import About from './pages/About';

export default function App() {
  return (
    <div>
      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/destination" className={({ isActive }) => isActive ? 'active' : ''}>Destination</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
