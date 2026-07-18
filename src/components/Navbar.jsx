import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navLinks } from '../data/content';
import Button from './Button';

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link to="/" className="text-lg font-semibold tracking-tight text-black">
          Sandra Munachi
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-accent' : 'text-black/70 hover:text-black'}`}>
              {link.label}
            </NavLink>
          ))}
          <Button href="/projects" variant="primary">Contact</Button>
        </nav>
        <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-black/10 bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-accent' : 'text-black/70 hover:text-black'}`} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <Button href="/projects" variant="primary" className="w-fit">Contact</Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
