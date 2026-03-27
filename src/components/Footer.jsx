import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-teal-900/20 pt-24 pb-12">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="/image/rwanda-landscape-2.jpg" 
          alt="Rwanda landscape" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-16 left-1/4 w-72 h-72 bg-gradient-to-r from-teal-500/20 to-emerald-500/10 rounded-full blur-3xl -rotate-12 animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-gradient-to-l from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl rotate-12 animate-pulse delay-1000" />

      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Logo & Description */}
            <div className="lg:col-span-1">
              <div className="flex flex-col items-center lg:items-start mb-8">
                <div className="relative mb-6">
                  <svg className="w-20 h-20 text-teal-400 drop-shadow-2xl mx-auto lg:ml-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L10.91 8.26L12 2Z"/>
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/30 to-emerald-500/30 rounded-2xl blur-xl animate-ping" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-white via-teal-100 to-emerald-100 bg-clip-text text-transparent text-center lg:text-left mb-4 drop-shadow-lg">
                  RwandaTours
                </h3>
                <p className="text-gray-400 text-lg text-center lg:text-left leading-relaxed max-w-md">
                  {t ? t('description') : "Crafting unforgettable adventures in the Land of a Thousand Hills since 2018."}
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                {t ? t('quickLinks') : "Quick Links"}
                <span className="w-2 h-2 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-400 hover:text-teal-300 font-medium transition-all duration-300 hover:translate-x-2 flex items-center group">
                    {t ? t('home') : "Home"}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="text-gray-400 hover:text-teal-300 font-medium transition-all duration-300 hover:translate-x-2 flex items-center group">
                    {t ? t('destinations') : "Destinations"}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-teal-300 font-medium transition-all duration-300 hover:translate-x-2 flex items-center group">
                    {t ? t('aboutUs') : "About Us"}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-400 hover:text-teal-300 font-medium transition-all duration-300 hover:translate-x-2 flex items-center group">
                    {t ? t('contact') : "Contact"}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              </ul>
            </div>

           

{/* Services */}
<div>
  <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
    {t ? t('services') : "Our Services"}
    <span className="w-2 h-2 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
  </h4>
  <ul className="space-y-3">
    <li 
      className="text-gray-400 hover:text-emerald-300 cursor-pointer transition-all duration-300 hover:translate-x-2"
      onClick={() => navigate('/services/gorilla-trekking')}
    >
      {t ? t('gorillaTrekking') : "Gorilla Trekking"}
    </li>
    <li 
      className="text-gray-400 hover:text-emerald-300 cursor-pointer transition-all duration-300 hover:translate-x-2"
      onClick={() => navigate('/services/safari-adventures')}
    >
      {t ? t('safariAdventures') : "Safari Adventures"}
    </li>
    <li 
      className="text-gray-400 hover:text-emerald-300 cursor-pointer transition-all duration-300 hover:translate-x-2"
      onClick={() => navigate('/services/cultural-tours')}
    >
      {t ? t('culturalTours') : "Cultural Tours"}
    </li>
    <li 
      className="text-gray-400 hover:text-emerald-300 cursor-pointer transition-all duration-300 hover:translate-x-2"
      onClick={() => navigate('/services/luxury-accommodations')}
    >
      {t ? t('luxuryAccommodations') : "Luxury Accommodations"}
    </li>
    <li 
      className="text-gray-400 hover:text-emerald-300 cursor-pointer transition-all duration-300 hover:translate-x-2"
      onClick={() => navigate('/services/lake-kivu-retreats')}
    >
      {t ? t('lakeKivuRetreats') : "Lake Kivu Retreats"}
    </li>
  </ul>
</div>

            {/* Contact */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                {t ? t('Touch') : "Get In Touch"}
                <span className="w-2 h-2 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full" />
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-400 hover:text-teal-300 transition-all duration-300 group">
                  <div className="w-10 h-10 bg-teal-500/20 backdrop-blur rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  
                  {t ? t('ntirenganyaolivier78@gmail.com') : "ntirenganyaolivier78@gmail.com"}
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-emerald-300 transition-all duration-300 group">
                  <div className="w-10 h-10 bg-emerald-500/20 backdrop-blur rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  {t ? t('+250 794 096 114') : "+250 794 096 114"}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800/50 pt-12 mt-16">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-400 text-sm md:text-base text-center md:text-left">
                © {new Date().getFullYear()} RwandaTours. {t ? t('footer.copyright') : "Crafting adventures in the Land of a Thousand Hills. All rights reserved."}
              </p>
              <div className="flex gap-6">
                {['Twitter', 'Instagram', 'Facebook', 'WhatsApp'].map((social, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="group w-12 h-12 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center hover:bg-teal-500/20 hover:shadow-xl transition-all duration-400 hover:scale-110 hover:-translate-y-1"
                  >
                    <span className="text-gray-400 group-hover:text-teal-300 font-bold text-sm">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}