import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: '/image/rwanda-hero.jpg',
    title: 'The Land of a Thousand Hills',
    description: 'Experience the breathtaking lush landscapes of Rwanda.'
  },
  {
    image: '/image/kigali-city-1.jpg',
    title: 'Vibrant Kigali',
    description: 'Discover the cleanest and safest city in Africa.'
  },
  {
    image: '/image/gorilla-chimp-safari.jpg',
    title: 'Majestic Wildlife',
    description: 'Come face to face with the rare mountain gorillas.'
  }
];

const tours = [
  {
    id: 1,
    title: 'Volcanoes Gorilla Trekking',
    duration: '3 Days, 2 Nights',
    price: '$1,500',
    location: 'Volcanoes National Park',
    desc: 'An unforgettable encounter with the majestic mountain gorillas in their natural habitat.',
    image: '/image/gorilla-chimp-safari.jpg',
    tags: ['Wildlife', 'Trekking']
  },
  {
    id: 2,
    title: 'Akagera Safari Experience',
    duration: '2 Days, 1 Night',
    price: '$450',
    location: 'Akagera National Park',
    desc: 'Discover the big five in Rwanda\'s only savannah park, featuring stunning lakes and wildlife.',
    image: '/image/safari-vehicle.jpg',
    tags: ['Safari', 'Nature']
  },
  {
    id: 3,
    title: 'Nyungwe Canopy Walk & Chimps',
    duration: '4 Days, 3 Nights',
    price: '$850',
    location: 'Nyungwe Forest',
    desc: 'Explore one of Africa\'s oldest rainforests, walk the canopy, and track playful chimpanzees.',
    image: '/image/beauty-of-nature.jpg',
    tags: ['Adventure', 'Forest']
  },
  {
    id: 4,
    title: 'Lake Kivu Relaxation Retreat',
    duration: '3 Days, 2 Nights',
    price: '$600',
    location: 'Lake Kivu',
    desc: 'Unwind by the serene shores of Lake Kivu, enjoy boat rides, hot springs, and coffee tours.',
    image: '/image/lake-kivu-1.jpg',
    tags: ['Relaxation', 'Water']
  },
  {
    id: 5,
    title: 'Kigali Cultural City Tour',
    duration: '1 Day',
    price: '$120',
    location: 'Kigali City',
    desc: 'A vibrant journey through Kigali, visiting memorials, markets, and art galleries.',
    image: '/image/kigali-modern.jpg',
    tags: ['Culture', 'City']
  },
  {
    id: 6,
    title: 'Gishwati-Mukura Exploration',
    duration: '2 Days, 1 Night',
    price: '$380',
    location: 'Gishwati-Mukura',
    desc: 'Visit Rwanda\'s newest national park, a restored haven for primates and diverse birdlife.',
    image: '/image/luxury-safari-adventure.jpg',
    tags: ['Eco-Tourism', 'Birding']
  }
];

export default function Destinations() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-16 pb-20 min-h-screen">
      {/* Hero Image Slider */}
      <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden mb-16 rounded-3xl mx-4 shadow-2xl overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'scale-100 opacity-100 z-10' : 'scale-105 opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 via-black/50 to-gray-900/70 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 py-12">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-2xl drop-shadow-lg">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-teal-400 w-12 shadow-lg' : 'bg-white/60 hover:bg-white shadow-md'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-teal-600 to-gray-900 bg-clip-text text-transparent">Tour Packages</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Explore our curated selection of extraordinary Rwandan adventures, designed for every type of traveler.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 flex flex-col group hover:-translate-y-3">
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-teal-50">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl text-lg font-bold text-teal-700 shadow-2xl border border-teal-200">
                  {tour.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm font-bold uppercase tracking-wider bg-teal-100 text-teal-800 px-3 py-1 rounded-full">{tour.location}</span>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100/80 px-3 py-1.5 rounded-xl">{tour.duration}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{tour.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{tour.desc}</p>
                
                <div className="flex gap-2 mb-8 flex-wrap">
                  {tour.tags.map((tag) => (
                    <span key={tag} className="text-xs font-bold bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-3 py-1.5 rounded-full shadow-md">{tag}</span>
                  ))}
                </div>
                
                <div className="flex gap-4 pt-6 border-t border-gray-100">
                  <Link to={`/tour/${tour.id}`} className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 border border-teal-200 text-teal-700 text-center py-3 rounded-2xl font-bold hover:bg-teal-50 hover:shadow-md transition-all group/link">
                    View Details
                  </Link>
                  <Link to={`/book/${tour.id}`} className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-center py-3 rounded-2xl font-bold hover:from-teal-700 hover:to-emerald-700 shadow-xl hover:shadow-2xl hover:shadow-teal-500/30 transition-all">
                    Book Now →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

