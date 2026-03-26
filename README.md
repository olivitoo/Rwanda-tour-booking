# Rwanda Tours Booking Website

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) (or port shown)

## ✨ Features

- **Responsive Design**: Mobile-first, Tailwind CSS 4
- **Modern Stack**: React 19, Vite 8, React Router 7
- **Pages**: Home, Destinations, About, Contact, Book, Confirmation
- **Interactive Booking**: Form with mock submission & confirmation page
- **Beautiful UI**: Hero sliders, animations, gradients
- **Production Ready**: `npm run build` → dist/ folder

## 📱 Pages & Flow

1. `/` - Hero + Featured tours
2. `/destinations` - Tour catalog → Book buttons
3. `/book/:id` - Booking form → Submit → `/confirmation`
4. `/about` - Company story & team
5. `/contact` - Contact form & details

## 🛠️ Scripts

- `npm run dev` - Development server
- `npm run build` - Production build (dist/)
- `npm run preview` - Preview production build
- `npm run lint` - ESLint check

## 📁 Project Structure

```
src/
├── pages/     # Route components
├── components/ # Navbar, Footer
├── App.jsx    # Router setup
└── main.jsx   # Entry point
```

## 🌟 Test Booking Flow

1. Go to `/destinations`
2. Click "Book Now" on any tour
3. Fill form → Submit
4. See confirmation with your data!

## 🔮 Future Enhancements

- Authentication (Login/Register)
- Real backend (Node/Supabase)
- Stripe payments
- Admin dashboard
- Email notifications
