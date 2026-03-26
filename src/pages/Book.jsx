import { useParams, Link } from 'react-router-dom';

export default function Book() {
  const { id } = useParams();

  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="mb-8">
        <Link to="/destinations" className="text-teal-600 font-medium hover:text-teal-700 flex items-center gap-2">
          &larr; Back to Destinations
        </Link>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-teal-900 text-white p-8 md:p-12 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Complete Your Booking</h1>
          <p className="text-teal-100 text-lg">You are booking Tour #{id}. Please provide your details below.</p>
        </div>
        
        <form className="p-8 md:p-12">
          <div className="space-y-8">
            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">1. Guest Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="Doe" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="+250 788 123 456" />
                </div>
              </div>
            </div>

            {/* Trip Details */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">2. Trip Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-600" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-600">
                    {[1, 2, 3, 4, 5, '6+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" placeholder="Dietary requirements, accessibility needs, etc."></textarea>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button type="button" className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-lg shadow-teal-500/30 transform hover:-translate-y-1">
                Confirm & Pay
              </button>
              <p className="text-center text-gray-500 text-sm mt-4">Safe and secure payment gateway powered by Stripe.</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
