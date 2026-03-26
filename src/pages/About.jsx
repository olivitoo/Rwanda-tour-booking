export default function About() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About RwandaTours</h1>
        <p className="text-xl text-gray-600">We are dedicated to showing you the remarkable beauty, wildlife, and culture of the Land of a Thousand Hills.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <img src="src/pages/image/kigali-Rwanda.jpg" alt="Rwandan hills" className="rounded-2xl shadow-xl w-full h-[400px] object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            Founded in Kigali, RwandaTours was born out of a profound love for our country's natural heritage. From the misty volcanoes where majestic gorillas roam, to the vibrant life in our capital city, we craft journeys that are immersive, sustainable, and unforgettable.
          </p>
          <ul className="space-y-4">
            {['Sustainable & Eco-Friendly Tourism', 'Local expert guides with years of experience', 'Unforgettable wildlife encounters', 'Seamless travel arrangements and comfort'].map((item, i) => (
              <li key={i} className="flex items-center text-gray-700 font-medium">
                <svg className="w-6 h-6 text-teal-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
