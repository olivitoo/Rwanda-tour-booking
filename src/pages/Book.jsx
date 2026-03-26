import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    specialRequests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      const params = new URLSearchParams({
        ...formData,
        id,
        tour: 'Volcanoes Gorilla Trekking',
        total: '$1,650'
      });
      navigate(`/confirmation?${params.toString()}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 relative overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0">
        <img 
          src="/image/luxury-safari-adventure.jpg" 
          alt="Adventure booking" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/80 to-gray-900/90" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-12">
          <Link to={`/destinations`} className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-semibold group">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Destinations
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Tour Summary Card */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/70 p-10 sticky top-24 hover:shadow-teal-500/30 transition-all duration-500 group">
            <div className="text-center lg:text-left mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent mb-6">
                Booking Confirmation
              </h1>
              <p className="text-xl text-gray-700">Tour #{id} - Complete your adventure details</p>
            </div>

            {/* Tour Preview */}
            <div className="bg-gradient-to-br from-gray-50 to-teal-50 rounded-2xl p-8 mb-8 border border-teal-100">
              <div className="flex items-start gap-6 mb-6">
                <div className="relative">
                  <img 
                    src={`/image/gorilla-chimp-safari.jpg`} 
                    alt="Selected tour" 
                    className="w-32 h-32 rounded-2xl object-cover shadow-xl border-4 border-white"
                  />
                  <div className="absolute -top-2 -right-2 bg-emerald-500 text-white px-3 py-1 rounded-xl text-sm font-bold shadow-lg">
                    Popular
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl font-bold text-gray-900 truncate">Volcanoes Gorilla Trekking</h3>
                  <p className="text-sm text-gray-500 mb-1">Volcanoes National Park</p>
                  <p className="text-3xl font-bold text-teal-600">$1,500</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>Duration: <span className="font-bold text-gray-900">3 Days, 2 Nights</span></div>
                <div>Availability: <span className="text-emerald-600 font-bold">12 spots left</span></div>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span>Base Price (per person)</span>
                <span className="font-bold">$1,500</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span>Taxes & Fees</span>
                <span className="font-bold">$150</span>
              </div>
              <div className="flex justify-between py-4 border-b-2 border-teal-200 text-2xl font-bold text-teal-700">
                <span>Total</span>
                <span>$1,650</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <p className="text-emerald-800 font-semibold text-center">✅ Secure payment powered by Stripe. No hidden fees.</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/70 p-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-6 border-gray-200">Guest Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">First Name *</label>
                  <input 
                    type="text" 
                    name="firstName"
                    required 
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl" 
                    placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">Last Name *</label>
                  <input 
                    type="text" 
                    name="lastName"
                    required 
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl" 
                    placeholder="Doe" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-3">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl" 
                    placeholder="john@example.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-3">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl" 
                    placeholder="+250 788 123 456" />
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/70 p-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-6 border-gray-200">Trip Preferences</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">Preferred Start Date *</label>
                  <input 
                    type="date" 
                    name="date"
                    required 
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">Number of Guests *</label>
                  <select 
                    name="guests"
                    required 
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl"
                  >
                    <option value="">Select...</option>
                    {[1,2,3,4,5,'6+'].map(n => <option key={n} value={n}>{n} {n==='1' ? 'Guest' : 'Guests'}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3">Special Requests</label>
                <textarea 
                  name="specialRequests"
                  rows="4" 
                  value={formData.specialRequests}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white/50 focus:ring-4 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-lg hover:shadow-xl resize-vertical" 
                  placeholder="Dietary needs, accessibility, room preferences..."
                ></textarea>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <button 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 text-white py-6 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:shadow-teal-500/50 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm border-0 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Processing...' : 'Secure Booking & Pay Now →'}
              </button>
            </form>

            <div className="text-center text-sm text-gray-500 pt-8 border-t border-gray-200">
              🔒 Secure payment. Full refund policy. 24/7 customer support.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
