const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Destination = require('./models/Destination');

dotenv.config({ path: './.env' });

mongoose.connect(process.env.MONGODB_URI);

const destinations = [
  {
    name: 'Bali Paradise',
    country: 'Indonesia',
    description: 'Experience the beautiful beaches, rich culture, and stunning landscapes of Bali.',
    price: 899,
    duration: '7 days',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    rating: 4.8,
    availableSpots: 15,
    includes: ['Hotel Accommodation', 'Breakfast', 'Airport Transfer', 'Guided Tours'],
    excludes: ['Flight Tickets', 'Lunch & Dinner', 'Travel Insurance'],
  },
  {
    name: 'Swiss Alps Adventure',
    country: 'Switzerland',
    description: 'Explore the majestic Swiss Alps with breathtaking views and outdoor activities.',
    price: 1299,
    duration: '5 days',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99',
    rating: 4.9,
    availableSpots: 10,
    includes: ['Mountain Lodge', 'Ski Pass', 'Equipment Rental', 'Breakfast'],
    excludes: ['Flight Tickets', 'Lunch & Dinner', 'Ski Clothing'],
  },
  {
    name: 'Tokyo Explorer',
    country: 'Japan',
    description: 'Discover the vibrant culture, amazing food, and modern attractions of Tokyo.',
    price: 1099,
    duration: '6 days',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    rating: 4.7,
    availableSpots: 20,
    includes: ['Hotel Accommodation', 'Breakfast', 'City Tour', 'Subway Pass'],
    excludes: ['Flight Tickets', 'Lunch & Dinner', 'Travel Insurance'],
  },
];

const seedData = async () => {
  try {
    await Destination.deleteMany();
    await Destination.insertMany(destinations);
    console.log('Data seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();