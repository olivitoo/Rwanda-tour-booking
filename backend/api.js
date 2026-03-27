// api.js - Create an API service
const API_URL = 'http://localhost:5000/api';

export const api = {
  // Destinations
  getDestinations: () => fetch(`${API_URL}/destinations`).then(res => res.json()),
  getDestination: (id) => fetch(`${API_URL}/destinations/${id}`).then(res => res.json()),
  
  // Bookings
  createBooking: (token, bookingData) => fetch(`${API_URL}/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(bookingData)
  }).then(res => res.json()),
  
  // Contact
  submitContact: (data) => fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  
  // Auth
  register: (data) => fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  
  login: (data) => fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
};