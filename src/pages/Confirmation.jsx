import { useSearchParams, Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Confirmation() {
  const [searchParams] = useSearchParams();
  const bookingData = {
    id: searchParams.get('id') || '1',
    firstName: searchParams.get('firstName') || 'John',
    lastName: searchParams.get('lastName') || 'Doe',
    email: searchParams.get('email') || 'john@example.com',
    date: searchParams.get('date') || new Date().toISOString().split('T')[0],
    guests: searchParams.get('guests') || '2',
    tourName: searchParams.get('tour') || 'Volcanoes Gorilla Trekking',
    total: searchParams.get('total') || '$1,650'
  };

  useEffect(() => {
    // Mock email notification
    console.log('Booking confirmed for:', bookingData);
  }, []);

  return (
    <div className="min-h-screen pt-24 bg-gradient-to-br from-emerald-50 via-teal-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Success Header */}
        <div className="text-center mb-20">
          <div className="w-32 h-32 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
            Booking Confirmed!
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">Your adventure in Rwanda is locked in. Get ready for an unforgettable journey!</p>
        </div>

        {/* Confirmation Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-emerald-100 p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Booking Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-teal-700 mb-6">Traveler Information</h3>
              <div className="space-y-4 text-lg">
                <div><span className="font-semibold text-gray-700">Name:</span> {bookingData.firstName} {bookingData.lastName}</div>
                <div><span className="font-semibold text-gray-700">Email:</span> {bookingData.email}</div>
                <div><span className="font-semibold text-gray-700">Guests:</span> {bookingData.guests}</div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-teal-700 mb-6">Tour Details</h3>
              <div className="space-y-4 text-lg">
                <div><span className="font-semibold text-gray-700">Tour:</span> {bookingData.tourName}</div>
                <div><span className="font-semibold text-gray-700">ID:</span> #{bookingData.id}</div>
                <div><span className="font-semibold text-gray-700">Start Date:</span> {new Date(bookingData.date).toLocaleDateString()}</div>
                <div className="text-3xl font-bold text-emerald-600 pt-4 border-t border-emerald-200">Total: {bookingData.total}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="text-center space-y-6">
          <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-emerald-800 mb-4">What's Next?</h3>
            <ul className="text-lg text-emerald-700 space-y-2 max-w-2xl mx-auto">
              <li>✅ Confirmation email sent to {bookingData.email}</li>
              <li>📱 You&apos;ll receive WhatsApp updates 48 hours before departure</li>
              <li>🧳 Check your inbox for detailed itinerary & packing list</li>
              <li>📞 Call +250 794 096 114 with any questions</li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="px-8 py-4 bg-teal-600 text-white rounded-2xl font-bold text-lg hover:bg-teal-700 shadow-xl hover:shadow-2xl transition-all">
              Book Another Tour
            </Link>
            <Link to="/destinations" className="px-8 py-4 border-2 border-teal-600 text-teal-600 rounded-2xl font-bold text-lg hover:bg-teal-600 hover:text-white shadow-xl hover:shadow-2xl transition-all">
              View All Tours
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
