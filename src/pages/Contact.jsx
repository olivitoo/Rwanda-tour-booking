export default function Contact() {
  return (
    <div className="min-h-screen pt-24 relative overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0">
        <img 
          src="/image/kigali-modern.jpg" 
          alt="Kigali skyline" 
          className="w-full h-[70vh] object-cover opacity-10 lg:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-black/80 to-teal-900/70" />
      </div>

      <div className="relative z-10">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 lg:py-40 mb-24">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 drop-shadow-2xl bg-gradient-to-r from-teal-400 via-white to-emerald-300 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-lg leading-relaxed">
            Ready for your Rwanda adventure? Our team is standing by to craft your perfect journey.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <div className="bg-white/20 backdrop-blur-2xl rounded-3xl p-12 border border-white/30 shadow-2xl hover:shadow-teal-500/40 transition-all duration-700 hover:scale-[1.02] hover:-translate-y-4 group">
                <h2 className="text-4xl font-bold text-white mb-12 bg-gradient-to-r from-teal-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-xl group-hover:from-teal-300 group-hover:to-emerald-200 transition-all">Contact Details</h2>
                
                <div className="space-y-10">
                  {/* Location */}
                  <div className="group/contact flex items-start hover:translate-x-4 transition-all duration-500">
                    <div className="bg-teal-500/30 backdrop-blur-xl p-5 rounded-3xl text-teal-200 mr-6 shadow-2xl border-2 border-teal-500/40 hover:bg-teal-400/40 hover:border-teal-400/60 w-20 h-20 flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-all duration-400">
                      <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-3 group-hover/contact:text-teal-100">Kigali Office</h4>
                      <p className="text-gray-200 leading-relaxed text-lg">KN 5 Rd, Kigali<br/>Rwanda Heights Building, 3rd Floor</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="group/contact flex items-start hover:translate-x-4 transition-all duration-500">
                    <div className="bg-emerald-500/30 backdrop-blur-xl p-5 rounded-3xl text-emerald-200 mr-6 shadow-2xl border-2 border-emerald-500/40 hover:bg-emerald-400/40 hover:border-emerald-400/60 w-20 h-20 flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-all duration-400">
                      <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-3 group-hover/contact:text-emerald-100">Email Us</h4>
                      <a href="mailto:bookings@rwandatours.com" className="text-gray-200 hover:text-emerald-200 text-lg font-medium block leading-relaxed transition-colors">bookings@rwandatours.com</a>
                      <a href="mailto:ntirenganyaolivier78@gmail.com" className="text-gray-200 hover:text-emerald-200 text-lg font-medium block leading-relaxed transition-colors">ntirenganyaolivier78@gmail.com</a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="group/contact flex items-start hover:translate-x-4 transition-all duration-500">
                    <div className="bg-blue-500/30 backdrop-blur-xl p-5 rounded-3xl text-blue-200 mr-6 shadow-2xl border-2 border-blue-500/40 hover:bg-blue-400/40 hover:border-blue-400/60 w-20 h-20 flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-all duration-400">
                      <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-3 group-hover/contact:text-blue-100">Call Anytime</h4>
                      <p className="text-gray-200 leading-relaxed text-lg">+250 794 096 114<br/>Daily 8AM - 8PM (CAT)</p>
                    </div>
                  </div>
                </div>

                {/* Map Preview */}
                <div className="mt-16 pt-12 border-t border-white/20">
                  <h5 className="text-xl font-bold text-white mb-6">Find Us Here</h5>
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                    <img 
                      src="/image/kigali-rwanda-2.jpg" 
                      alt="Office location map" 
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                    <div className="absolute top-4 left-4 bg-emerald-500 text-white px-4 py-2 rounded-2xl font-bold shadow-xl">
                      We're Here!
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white/95 backdrop-blur-3xl rounded-3xl p-12 shadow-2xl border border-gray-200/50 hover:shadow-xl hover:shadow-gray-300/50 hover:-translate-y-2 transition-all duration-700 group/form">
                <h2 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent group-hover/form:from-teal-700 group-hover/form:to-emerald-700">Send Message</h2>
                <p className="text-xl text-gray-600 mb-12">We&apos;ll respond within 2 hours</p>
                
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-lg font-bold text-gray-800 mb-4">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 bg-white/80 focus:ring-4 focus:ring-teal-500/30 focus:border-teal-500 outline-none transition-all shadow-md hover:shadow-xl hover:border-gray-300 text-lg placeholder-gray-500" 
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-bold text-gray-800 mb-4">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 bg-white/80 focus:ring-4 focus:ring-teal-500/30 focus:border-teal-500 outline-none transition-all shadow-md hover:shadow-xl hover:border-gray-300 text-lg placeholder-gray-500" 
                        placeholder="your.email@domain.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-lg font-bold text-gray-800 mb-4">Your Message</label>
                    <textarea 
                      rows="6" 
                      required 
                      className="w-full px-6 py-5 rounded-2xl border-2 border-gray-200 bg-white/80 focus:ring-4 focus:ring-teal-500/30 focus:border-teal-500 outline-none transition-all shadow-md hover:shadow-xl hover:border-gray-300 text-lg resize-vertical placeholder-gray-500" 
                      placeholder="Tell us about your dream Rwanda adventure..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 text-white py-7 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:shadow-teal-500/50 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-400 backdrop-blur-md border-0 group/btn"
                  >
                    <span className="group-hover/btn:translate-x-2 transition-transform">Send Message →</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

