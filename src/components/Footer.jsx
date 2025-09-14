import logo from '/src/assets/logo-manthan.png'; // Corrected Path
import { CONTACT } from '../data/config';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 py-10 px-4 mt-10 text-white/70">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 md:p-12">
        <div>
          <Link to="/" className="mb-4 md:mb-10 gap-2 flex items-center hover:scale-105 transition-transform duration-200">
            <img src={logo} alt="Manthan Logo" className="h-7 md:h-20" />
            <span className="text-purple-400 text-start font-medium text-lg md:text-4xl md:-mb-2 underline md:no-underline underline-offset-4">DISHA-The Guidance</span>
          </Link>
          <p className="text-balance text-light md:text-lg">DISHA – The Guidance is the technical committee of COER University, dedicated to inspiring innovation through workshops, hackathons, and the annual techno-management fest Manthan.</p>
        </div>
        <div className="grid grid-cols-1 gap-2 md:gap-1 md:mx-5">
          <h2 className="text-xl font-semibold mb-2 md:mt-10 text-purple-400 underline underline-offset-4">Contact Us</h2>
          <p className="md:-mb-2">
            <i className="fa-solid fa-location-dot spin mr-2"></i>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a>
          </p>
          <p className="md:-mb-2">
            <i className="fa-solid fa-envelope mr-2"></i>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <p className="md:-mb-2">
            <i className="fa-solid fa-phone-volume mr-2"></i>
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4 md:mt-10 text-purple-400 underline underline-offset-4">Follow Us</h2>
          <div className="flex gap-4 md:gap-8 text-2xl">
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-sm text-white/50 border-t border-white/10 pt-4">
        <p>© 2025 Manthan. All rights reserved.</p>
      </div>
    </footer>
  );
}