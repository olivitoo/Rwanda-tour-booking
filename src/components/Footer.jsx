export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 text-center border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-2xl font-bold text-white">RWANDA TOUR BOOKING</p>
        <p>&copy; {new Date().getFullYear()} Rwanda Tour Booking. All rights reserved.</p>
      </div>
    </footer>
  );
}
