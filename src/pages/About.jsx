export default function About() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <div className="relative h-[70vh] bg-[url('/image/kigali-rwanda-1.jpg')] bg-cover bg-center mb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/70 via-black/60 to-gray-900/80" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl tracking-tight">
            About <span className="text-teal-400 block">RwandaTours</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-lg leading-relaxed">
            We are dedicated to showing you the remarkable beauty, wildlife, and culture of the Land of a Thousand Hills.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 bg-gradient-to-r from-teal-600 to-gray-900 bg-clip-text text-transparent">Our Mission</h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Founded in Kigali, RwandaTours was born out of a profound love for our country&apos;s natural heritage. From the misty volcanoes where majestic gorillas roam, to the vibrant life in our capital city, we craft journeys that are immersive, sustainable, and unforgettable.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Sustainable & Eco-Friendly Tourism',
                'Local expert guides with years of experience',
                'Unforgettable wildlife encounters',
                'Seamless travel arrangements and comfort'
              ].map((item, i) => (
                <div key={i} className="group flex items-start p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-100 hover:shadow-xl hover:shadow-teal-200 transition-all duration-300">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-xl text-white font-bold text-xl mr-4 flex-shrink-0 group-hover:scale-110 transition-transform mt-0.5">
                    {i + 1}
                  </div>
                  <span className="font-medium text-gray-800 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <img 
              src="/image/kigali-city-2.jpg" 
              alt="Kigali skyline" 
              className="w-full h-96 object-cover rounded-3xl shadow-2xl border-8 border-white/50 hover:scale-105 hover:rotate-1 transition-all duration-500 group/image"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-2xl blur-xl" />
          </div>
        </div>

        {/* Our Story Timeline */}
        <div className="relative max-w-4xl mx-auto mb-24">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-20 bg-gradient-to-r from-gray-900 to-teal-900 bg-clip-text text-transparent">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-teal-500 to-emerald-500" />
            <div className="space-y-16">
              {[
                {
                  year: '2018',
                  title: 'Founded in Kigali',
                  desc: 'Started with a single Land Cruiser and passion for Rwanda&apos;s hidden gems.',
                  image: '/image/rwanda-flag.jpg'
                },
                {
                  year: '2020',
                  title: 'First Gorilla Permits',
                  desc: 'Secured official RDB permits and began life-changing gorilla treks.',
                  image: '/image/inyambo-cow-rwanda.jpg'
                },
                {
                  year: '2023',
                  title: 'Award Winning Tours',
                  desc: 'Recognized as Rwanda&apos;s top sustainable tourism operator.',
                  image: '/image/rwanda-landscape-2.jpg'
                }
              ].map((milestone, i) => (
                <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 group`}>
                  <div className="lg:w-1/2">
                    <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 hover:shadow-teal-500/20 hover:scale-[1.02] transition-all duration-500 group-hover:shadow-2xl">
                      <div className="flex items-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mr-4 shadow-xl">
                          {milestone.year.slice(-2)}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{milestone.title}</h3>
                      </div>
                      <p className="text-lg text-gray-700 leading-relaxed">{milestone.desc}</p>
                    </div>
                  </div>
                  <img 
                    src={milestone.image} 
                    alt={milestone.title}
                    className="w-80 h-64 object-cover rounded-3xl shadow-2xl border-4 border-white/30 hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">Meet Our Experts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Olivier Ntirenganya', role: 'Founder & CEO', image: '/image/milking-cow-palace.jpg', specialty: 'Gorilla Trekking Expert' },
              { name: 'Sarah Umulisa', role: 'Operations Director', image: '/image/kigali-rwanda-beach.jpg', specialty: 'Luxury Safaris' },
              { name: 'Jean Bosco', role: 'Head Guide', image: '/image/sacred-cow.jpg', specialty: 'Cultural Tours' }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative mb-6 overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4">
                  <img src={member.image} alt={member.name} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                    <span className="bg-teal-500 text-white px-4 py-2 rounded-xl font-bold text-sm">{member.specialty}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-teal-600 font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
