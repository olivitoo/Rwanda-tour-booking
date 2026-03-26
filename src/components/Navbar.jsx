import { Link } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-xl border-b border-teal-100/50 shadow-xl shadow-teal-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 relative group">
            <Link to="/" className="relative z-10 flex items-center gap-3 text-2xl font-bold bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-700 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-all duration-300">
              <div className="relative">
                <svg className="w-12 h-12 text-teal-500 drop-shadow-2xl group-hover:rotate-6 transition-transform duration-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L10.91 8.26L12 2Z"/>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400/50 to-emerald-400/50 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              RwandaTours
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-12">
            <div className="flex space-x-8">
              <Link to="/" className="relative text-lg font-semibold text-gray-700 hover:text-teal-600 px-3 py-2 transition-all duration-300 group">
                Home
                <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-500 group-hover:w-8 transition-all duration-300" />
              </Link>
              <Link to="/destinations" className="relative text-lg font-semibold text-gray-700 hover:text-teal-600 px-3 py-2 transition-all duration-300 group">
                Destinations
                <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-500 group-hover:w-12 transition-all duration-300" />
              </Link>
              <Link to="/about" className="relative text-lg font-semibold text-gray-700 hover:text-teal-600 px-3 py-2 transition-all duration-300 group">
                About
                <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-500 group-hover:w-6 transition-all duration-300" />
              </Link>
              <Link to="/contact" className="relative text-lg font-semibold text-gray-700 hover:text-teal-600 px-3 py-2 transition-all duration-300 group">
                Contact
                <span className="absolute bottom-0 left-3 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-emerald-500 group-hover:w-8 transition-all duration-300" />
              </Link>
            </div>
            
            {/* CTA Button */}
            <Link 
              to="/destinations" 
              className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl hover:shadow-teal-500/50 hover:scale-105 transition-all duration-400 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                Book Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-400 transform -skew-x-12 -rotate-2 scale-110" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

