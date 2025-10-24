import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded hover:bg-sky-100 ${isActive ? 'text-sky-600 font-semibold' : ''}`;
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sky-600 text-white grid place-content-center rounded-full font-bold">SR</div>
          <div className="font-semibold">Shree Ramraj Memorial Public School</div>
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <a href="#about" className="px-3 py-2 rounded hover:bg-sky-100">About</a>
          <NavLink to="/admissions" className={linkClass}>Admissions</NavLink>
          <NavLink to="/fees" className={linkClass}>Fees</NavLink>
          <NavLink to="/results" className={linkClass}>Results</NavLink>
          <a href="#contact" className="px-3 py-2 rounded hover:bg-sky-100">Contact</a>
        </nav>
      </div>
    </header>
  );
}
