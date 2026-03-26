import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1542640244-7e672d6cb466?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'The Land of a Thousand Hills',
    description: 'Experience the breathtaking lush landscapes of Rwanda.'
  },
  {
    image: 'https://images.unsplash.com/photo-1589140410639-5eb8c946e4da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'Vibrant Kigali',
    description: 'Discover the cleanest and safest city in Africa.'
  },
  {
    image: 'https://images.unsplash.com/photo-1582239419515-bdbe4b4e311f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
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
    image: 'https://images.unsplash.com/photo-1582239419515-bdbe4b4e311f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Wildlife', 'Trekking']
  },
  {
    id: 2,
    title: 'Akagera Safari Experience',
    duration: '2 Days, 1 Night',
    price: '$450',
    location: 'Akagera National Park',
    desc: 'Discover the big five in Rwanda\'s only savannah park, featuring stunning lakes and wildlife.',
    image: 'https://images.unsplash.com/photo-1547471080-7fc2caa7df4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Safari', 'Nature']
  },
  {
    id: 3,
    title: 'Nyungwe Canopy Walk & Chimps',
    duration: '4 Days, 3 Nights',
    price: '$850',
    location: 'Nyungwe Forest',
    desc: 'Explore one of Africa\'s oldest rainforests, walk the canopy, and track playful chimpanzees.',
    image: 'https://images.unsplash.com/photo-1542640244-7e672d6cb466?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Adventure', 'Forest']
  },
  {
    id: 4,
    title: 'Lake Kivu Relaxation Retreat',
    duration: '3 Days, 2 Nights',
    price: '$600',
    location: 'Lake Kivu',
    desc: 'Unwind by the serene shores of Lake Kivu, enjoy boat rides, hot springs, and coffee tours.',
    image: 'https://images.unsplash.com/photo-1537243324-ee445ce8fcd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Relaxation', 'Water']
  },
  {
    id: 5,
    title: 'Kigali Cultural City Tour',
    duration: '1 Day',
    price: '$120',
    location: 'Kigali City',
    desc: 'A vibrant journey through Kigali, visiting memorials, markets, and art galleries.',
    image: 'https://images.unsplash.com/photo-1589140410639-5eb8c946e4da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Culture', 'City']
  },
  {
    id: 6,
    title: 'Gishwati-Mukura Exploration',
    duration: '2 Days, 1 Night',
    price: '$380',
    location: 'Gishwati-Mukura',
    desc: 'Visit Rwanda\'s newest national park, a restored haven for primates and diverse birdlife.',
    image: 'https://images.unsplash.com/photo-1627778534888-0df20c741e21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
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
      <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden mb-16">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-lg transform transition-transform duration-1000 translate-y-0">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-2xl drop-shadow-md">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-teal-400 w-8' : 'bg-white/60 hover:bg-white'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Tour Packages</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Explore our curated selection of extraordinary Rwandan adventures, designed for every type of traveler.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group transform hover:-translate-y-1">
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-teal-700 shadow-sm">
                  {tour.price}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600">{tour.location}</span>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{tour.duration}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{tour.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{tour.desc}</p>
                
                <div className="flex gap-2 mb-6 flex-wrap">
                  {tour.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full border border-teal-100">{tag}</span>
                  ))}
                </div>
                
                <div className="pt-4 border-t border-gray-100 flex gap-4">
                  <Link to={`/tour/${tour.id}`} className="flex-1 bg-white border-2 border-teal-600 text-teal-600 text-center py-2.5 rounded-xl font-semibold hover:bg-teal-50 transition-colors">
                    Details
                  </Link>
                  <Link to={`/book/${tour.id}`} className="flex-1 bg-teal-600 text-white text-center py-2.5 rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-md shadow-teal-500/20">
                    Book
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
