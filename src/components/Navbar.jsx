import { useState, useEffect, useRef } from 'react';
import { FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-manthan.png';
import clogo from "/src/assets/logo-coer.jpeg";

// All links, including those pointing to homepage sections, are defined here.
const links = [
  { href: '/#home', label: 'Home' },
  {
    label: 'About',
    dropdown: [
      { href: '/about/manthan', label: 'MANTHAN 2025' },
      { href: '/about/disha', label: 'DISHA The Guidance' },
      { href: '/about/coer', label: 'COER University' },
    ],
  },
  { href: '/#events', label: 'Events' },
  { href: '/#schedule', label: 'Schedule' },
  { href: '/#sponsors', label: 'Sponsors' },
  { href: '/team', label: 'Team' },
  { href: '/gallery', label: 'Gallery' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // For mobile menu
  const [isAboutOpen, setIsAboutOpen] = useState(false); // For desktop 'About' dropdown
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false); // For mobile 'About' dropdown
  const [scrolled, setScrolled] = useState(false);
  const aboutRef = useRef(null); // Ref to detect clicks outside the dropdown

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Effect to handle clicks outside of the desktop 'About' dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target)) {
        setIsAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [aboutRef]);

  // Close mobile menu and reset mobile dropdown when opening/closing mobile menu
  const toggleMobileMenu = () => {
    setOpen(!open);
    if (open) {
      setIsMobileAboutOpen(false); // Reset mobile about dropdown when closing menu
    }
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? 'bg-slate-900/80 glass' : 'bg-transparent'
      }`}>
      <nav className="container-max flex items-center justify-between py-4">
        <Link to="/" className="font-bold text-xl tracking-wide flex items-center">
          <img
            src={logo}
            alt="Manthan 2025 Logo"
            className="h-7 sm:h-10 aspect-square inline-block mr-2"
          />
          <span className="text-primary-400 text-end">DISHA–The Guidance</span>
        </Link>

        <button
          className="md:hidden p-2 rounded-lg glass "
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <FaBars />
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) =>
            l.dropdown ? (
              <li key={l.label} className="relative" ref={aboutRef}>
                <button
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="hover:text-primary-300 transition-colors flex items-center gap-1"
                >
                  {l.label}
                  <svg className={`w-4 h-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <ul className={`absolute ${isAboutOpen ? 'block' : 'hidden'} bg-slate-800 p-2 rounded-lg mt-2 w-48 shadow-lg`}>
                  {l.dropdown.map((item) => (
                    <li key={item.href}>
                      <Link
                        onClick={() => setIsAboutOpen(false)} // Close dropdown on item click
                        className="block px-4 py-2 hover:bg-slate-700 rounded-md"
                        to={item.href}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={l.href}>
                <Link
                  className="hover:text-primary-300 transition-colors "
                  to={l.href}
                >
                  {l.label}
                </Link>
              </li>
            )
          )}
          <li className="flex items-center gap-4">
            <Link
              to="/#events"
              className="ml-2 inline-block bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-xl"
            >
              Register
            </Link>
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <img
                src={clogo}
                alt="Coer University Logo"
                className="h-8 w-8 rounded-full object-cover"
              />
            </div>
          </li>
        </ul>
      </nav>


      {/* Mobile Navigation */}
      {open && (
        <div className="md:hidden glass">
          <ul className="px-4 pb-4 space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                {l.dropdown ? (
                  <div>
                    <button 
                      onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)} 
                      className="flex items-center justify-between gap-2 py-2 w-full text-left"
                    >
                      {l.label}
                      <svg className={`w-4 h-4 transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isMobileAboutOpen && (
                      <ul className="pl-4 mt-2 space-y-2">
                        {l.dropdown.map(item => (
                          <li key={item.href}>
                            <Link 
                              onClick={() => {
                                setOpen(false); 
                                setIsMobileAboutOpen(false);
                              }} 
                              className="block py-2 text-slate-300 hover:text-white transition-colors" 
                              to={item.href}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link 
                    onClick={() => {
                      setOpen(false);
                      setIsMobileAboutOpen(false); // Reset mobile about dropdown
                    }} 
                    className="block py-2" 
                    to={l.href}
                  > 
                    {l.label} 
                  </Link>
                )}
              </li>
            ))}
            <li className="flex items-center gap-4 pt-4">
              <Link 
                to="/#events" 
                onClick={() => {
                  setOpen(false);
                  setIsMobileAboutOpen(false);
                }} 
                className="ml-2 inline-block bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-xl" 
              >
                Register
              </Link>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <img
                  src={clogo}
                  alt="Coer University Logo"
                  className="h-8 w-8 rounded-full object-cover"
                />
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}