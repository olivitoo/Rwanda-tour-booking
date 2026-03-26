export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-16">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-[600px] bg-[url('/image/rwanda-hero.jpg')] bg-cover bg-center bg-no-repeat border-b-4 border-teal-500 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-900/60 to-gray-900/80" />
            <div className="absolute inset-0 bg-black/20" />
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
            <a href="#destinations" className="px-8 py-4 bg-teal-500 text-white rounded-full font-semibold text-lg hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/20 transform hover:-translate-y-1">
              Explore Tours
            </a>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/30">
              View Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Featured Destinations */}
      <div className="bg-gray-50 py-24" id="destinations">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Popular Destinations</h2>
            <p className="mt-4 text-gray-600">Explore our most requested tour packages</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { id: 1, title: 'Volcanoes National Park', desc: 'Experience the ultimate gorilla trekking adventure.', image: '/image/gorilla-chimp-safari.jpg' },
              { id: 2, title: 'Akagera National Park', desc: 'Discover the big five in a stunning savannah landscape.', image: '/image/safari-vehicles.jpg' },
              { id: 3, title: 'Lake Kivu', desc: 'Relax by the serene shores of one of Africa\'s great lakes.', image: '/image/lake-kivu-1.jpg' }
            ].map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 mb-6">{item.desc}</p>
                  <a href="/destinations" className="text-teal-600 font-semibold hover:text-teal-700 flex items-center gap-2">
                    Learn more <span>&rarr;</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section with Background */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/image/rwanda-landscape-1.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 bg-white/80 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Travelers Say</h2>
            <p className="text-xl text-gray-600 mb-16">Join thousands of satisfied adventurers</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { quote: "Gorilla trekking was life-changing!", name: "Sarah K.", image: '/image/beauty-of-nature.jpg' },
                { quote: "Kigali is incredibly clean and safe!", name: "Michael R.", image: '/image/kigali-city-1.jpg' },
                { quote: "Lake Kivu paradise on earth.", name: "Aisha M.", image: '/image/lake-kivu-serena-rwanda.jpg' }
              ].map((testimonial, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white shadow-lg border border-gray-100">
                  <img src={testimonial.image} alt="" className="w-20 h-20 rounded-full object-cover mx-auto mb-6 shadow-xl" />
                  <p className="text-gray-700 italic mb-6 font-medium">"{testimonial.quote}"</p>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
