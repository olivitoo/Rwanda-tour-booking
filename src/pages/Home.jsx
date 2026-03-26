export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-16">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-[600px] bg-gradient-to-br from-teal-900 to-gray-900 border-b-4 border-teal-500">
            <div className="absolute inset-0 bg-black/40"> <div>
          
        </div></div>
            
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-40 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
            Discover the Land of <br className="hidden md:block" />
            <span className="text-teal-400">a Thousand Hills</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200 mb-10 leading-relaxed">
            Experience the breathtaking beauty of Rwanda. From gorilla trekking in Volcanoes National Park to the serene shores of Lake Kivu.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-teal-500 text-white rounded-full font-semibold text-lg hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/20 transform hover:-translate-y-1 cursor-pointer">
              Explore Tours
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/30 cursor-pointer">
              View Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Featured Section Placeholder */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Popular Destinations</h2>
            <p className="mt-4 text-gray-600">Explore our most requested tour packages</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 1, title: 'Volcanoes National Park', desc: 'Experience the ultimate gorilla trekking adventure.' },
              { id: 2, title: 'Akagera National Park', desc: 'Discover the big five in a stunning savannah landscape.' },
              { id: 3, title: 'Lake Kivu', desc: 'Relax by the serene shores of one of Africa\'s great lakes.' }
            ].map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-48 bg-gray-200 overflow-hidden relative">
                  <div className="absolute inset-0 bg-teal-900/10 group-hover:bg-teal-900/0 transition-colors duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <button className="text-teal-600 font-semibold hover:text-teal-700 flex items-center gap-2 cursor-pointer">
                    Learn more <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
